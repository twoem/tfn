import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Plus, Trash2, X, Upload, Check } from 'lucide-react';

interface GalleryItem {
  _id: string;
  imageUrl: string;
  description: string;
}

const AdminGallery = () => {
  const { token } = useAuth();
  const queryClient = useQueryClient();
  const [isAdding, setIsAdding] = useState(false);
  const [newItem, setNewItem] = useState({ description: '', image: null as File | null });
  const [uploading, setUploading] = useState(false);

  const axiosConfig = {
    headers: { Authorization: `Bearer ${token}` }
  };

  const { data: items, isLoading } = useQuery<GalleryItem[]>({
    queryKey: ['admin-gallery'],
    queryFn: async () => {
      const response = await axios.get('/api/gallery');
      return response.data;
    },
  });

  const uploadMutation = useMutation({
    mutationFn: async (data: { description: string, image: File }) => {
      const formData = new FormData();
      formData.append('image', data.image);

      const uploadRes = await axios.post('/api/upload', formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      return axios.post('/api/gallery', {
        imageUrl: uploadRes.data.url,
        description: data.description
      }, axiosConfig);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-gallery'] });
      setIsAdding(false);
      setNewItem({ description: '', image: null });
      setUploading(false);
    },
    onError: () => setUploading(false)
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => axios.delete(`/api/gallery/${id}`, axiosConfig),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-gallery'] })
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newItem.image) {
      setUploading(true);
      uploadMutation.mutate({ description: newItem.description, image: newItem.image });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold text-gray-900">Manage Installation Gallery</h3>
        <button
          onClick={() => setIsAdding(true)}
          className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-md text-sm font-bold hover:bg-primary-dark transition-colors"
        >
          <Plus size={18} /> Upload Image
        </button>
      </div>

      {isAdding && (
        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 shadow-inner max-w-2xl">
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-bold">Upload New Gallery Item</h4>
            <button onClick={() => setIsAdding(false)} className="text-gray-500 hover:text-gray-700">
              <X size={20} />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 uppercase">Image File</label>
              <div className="flex items-center justify-center w-full">
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer bg-white hover:bg-gray-50 transition-colors">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload size={24} className="text-gray-400 mb-2" />
                    <p className="text-xs text-gray-500 font-medium">
                      {newItem.image ? newItem.image.name : 'Click to upload image'}
                    </p>
                  </div>
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    required
                    onChange={e => setNewItem({...newItem, image: e.target.files?.[0] || null})}
                  />
                </label>
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 uppercase">Description</label>
              <input
                type="text"
                required
                className="w-full px-3 py-2 border rounded-md text-sm outline-none"
                placeholder="e.g. Residential Fibre Installation in Bryanston"
                value={newItem.description}
                onChange={e => setNewItem({...newItem, description: e.target.value})}
              />
            </div>
            <button
              type="submit"
              disabled={uploading}
              className={`w-full bg-secondary text-white py-2 rounded-md font-bold text-sm transition-colors flex items-center justify-center gap-2 ${uploading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-secondary-dark'}`}
            >
              {uploading ? 'Uploading...' : <><Check size={18} /> Finish Upload</>}
            </button>
          </form>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {items?.map(item => (
          <div key={item._id} className="group relative aspect-square rounded-lg overflow-hidden border border-gray-200 bg-gray-50">
            <img src={item.imageUrl} alt={item.description} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3">
              <p className="text-[10px] text-white font-medium mb-2 truncate">{item.description}</p>
              <button
                onClick={() => deleteMutation.mutate(item._id)}
                className="bg-red-500 text-white p-1.5 rounded-md hover:bg-red-600 transition-colors self-end"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
      {isLoading && <div className="text-center py-10 text-gray-400 italic">Loading gallery...</div>}
    </div>
  );
};

export default AdminGallery;
