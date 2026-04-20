import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Plus, Trash2, Edit2, X, Check } from 'lucide-react';

interface Plan {
  _id: string;
  name: string;
  speed: string;
  price: number;
  features: string[];
}

const AdminPlans = () => {
  const { token } = useAuth();
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);
  const [currentPlan, setCurrentPlan] = useState<Partial<Plan>>({ name: '', speed: '', price: 0, features: [] });
  const [featureInput, setFeatureInput] = useState('');

  const axiosConfig = {
    headers: { Authorization: `Bearer ${token}` }
  };

  const { data: plans, isLoading } = useQuery<Plan[]>({
    queryKey: ['admin-plans'],
    queryFn: async () => {
      const response = await axios.get('/api/plans');
      return response.data;
    },
  });

  const createMutation = useMutation({
    mutationFn: (newPlan: Partial<Plan>) => axios.post('/api/plans', newPlan, axiosConfig),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-plans'] });
      setIsEditing(false);
      resetForm();
    }
  });

  const updateMutation = useMutation({
    mutationFn: (plan: Partial<Plan>) => axios.put(`/api/plans/${plan._id}`, plan, axiosConfig),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-plans'] });
      setIsEditing(false);
      resetForm();
    }
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => axios.delete(`/api/plans/${id}`, axiosConfig),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-plans'] })
  });

  const resetForm = () => {
    setCurrentPlan({ name: '', speed: '', price: 0, features: [] });
    setFeatureInput('');
  };

  const handleEdit = (plan: Plan) => {
    setCurrentPlan(plan);
    setIsEditing(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentPlan._id) {
      updateMutation.mutate(currentPlan);
    } else {
      createMutation.mutate(currentPlan);
    }
  };

  const addFeature = () => {
    if (featureInput.trim()) {
      setCurrentPlan({
        ...currentPlan,
        features: [...(currentPlan.features || []), featureInput.trim()]
      });
      setFeatureInput('');
    }
  };

  const removeFeature = (index: number) => {
    const newFeatures = [...(currentPlan.features || [])];
    newFeatures.splice(index, 1);
    setCurrentPlan({ ...currentPlan, features: newFeatures });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold text-gray-900">Manage Subscription Plans</h3>
        <button
          onClick={() => { resetForm(); setIsEditing(true); }}
          className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-md text-sm font-bold hover:bg-primary-dark transition-colors"
        >
          <Plus size={18} /> Add New Plan
        </button>
      </div>

      {isEditing && (
        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 shadow-inner">
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-bold">{currentPlan._id ? 'Edit Plan' : 'New Plan'}</h4>
            <button onClick={() => setIsEditing(false)} className="text-gray-500 hover:text-gray-700">
              <X size={20} />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 uppercase">Plan Name</label>
              <input
                type="text"
                required
                className="w-full px-3 py-2 border rounded-md text-sm outline-none focus:ring-2 focus:ring-primary/20"
                value={currentPlan.name}
                onChange={e => setCurrentPlan({...currentPlan, name: e.target.value})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 uppercase">Speed (e.g. 100Mbps)</label>
              <input
                type="text"
                required
                className="w-full px-3 py-2 border rounded-md text-sm outline-none focus:ring-2 focus:ring-primary/20"
                value={currentPlan.speed}
                onChange={e => setCurrentPlan({...currentPlan, speed: e.target.value})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 uppercase">Price (ZAR)</label>
              <input
                type="number"
                required
                className="w-full px-3 py-2 border rounded-md text-sm outline-none focus:ring-2 focus:ring-primary/20"
                value={currentPlan.price}
                onChange={e => setCurrentPlan({...currentPlan, price: Number(e.target.value)})}
              />
            </div>
            <div className="space-y-1 md:col-span-2">
              <label className="text-xs font-bold text-gray-500 uppercase">Features</label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  className="flex-grow px-3 py-2 border rounded-md text-sm outline-none"
                  placeholder="Add a feature..."
                  value={featureInput}
                  onChange={e => setFeatureInput(e.target.value)}
                  onKeyPress={e => e.key === 'Enter' && (e.preventDefault(), addFeature())}
                />
                <button type="button" onClick={addFeature} className="bg-gray-200 px-4 py-2 rounded-md text-sm font-bold">Add</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {currentPlan.features?.map((f, i) => (
                  <span key={i} className="bg-white border border-gray-200 px-2 py-1 rounded-md text-xs flex items-center gap-1">
                    {f} <button type="button" onClick={() => removeFeature(i)} className="text-red-500"><X size={12} /></button>
                  </span>
                ))}
              </div>
            </div>
            <div className="md:col-span-2 pt-2">
              <button
                type="submit"
                className="w-full bg-secondary text-white py-2 rounded-md font-bold text-sm hover:bg-secondary-dark transition-colors flex items-center justify-center gap-2"
              >
                <Check size={18} /> {currentPlan._id ? 'Update Plan' : 'Save Plan'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-gray-500 font-bold uppercase text-[10px]">
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Speed</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Features</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {plans?.map(plan => (
              <tr key={plan._id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 font-bold">{plan.name}</td>
                <td className="px-4 py-3">{plan.speed}</td>
                <td className="px-4 py-3 font-medium text-primary">R{plan.price}</td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1">
                    {plan.features.slice(0, 2).map((f, i) => (
                      <span key={i} className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded text-gray-600">{f}</span>
                    ))}
                    {plan.features.length > 2 && <span className="text-[10px] text-gray-400">+{plan.features.length - 2} more</span>}
                  </div>
                </td>
                <td className="px-4 py-3 text-right space-x-2">
                  <button onClick={() => handleEdit(plan)} className="text-blue-500 hover:text-blue-700 p-1"><Edit2 size={16} /></button>
                  <button onClick={() => deleteMutation.mutate(plan._id)} className="text-red-500 hover:text-red-700 p-1"><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {isLoading && <div className="text-center py-10 text-gray-400 italic">Loading plans...</div>}
      </div>
    </div>
  );
};

export default AdminPlans;
