import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Trash2, CheckCircle, Clock, Mail, Phone, User, MessageSquare } from 'lucide-react';

interface Ticket {
  _id: string;
  customerName: string;
  email: string;
  phone: string;
  message: string;
  status: 'pending' | 'resolved';
  createdAt: string;
}

const AdminTickets = () => {
  const { token } = useAuth();
  const queryClient = useQueryClient();

  const axiosConfig = {
    headers: { Authorization: `Bearer ${token}` }
  };

  const { data: tickets, isLoading } = useQuery<Ticket[]>({
    queryKey: ['admin-tickets'],
    queryFn: async () => {
      const response = await axios.get('/api/tickets', axiosConfig);
      return response.data;
    },
  });

  const statusMutation = useMutation({
    mutationFn: (data: { id: string, status: string }) =>
      axios.patch(`/api/tickets/${data.id}/status`, { status: data.status }, axiosConfig),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-tickets'] })
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => axios.delete(`/api/tickets/${id}`, axiosConfig),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-tickets'] })
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold text-gray-900">Support Tickets</h3>
        <div className="flex gap-2">
          <span className="flex items-center gap-1 text-xs font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded">
            <Clock size={12} /> {tickets?.filter(t => t.status === 'pending').length} Pending
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {tickets?.map(ticket => (
          <div key={ticket._id} className={`p-5 rounded-xl border transition-all ${ticket.status === 'resolved' ? 'bg-gray-50 border-gray-100 opacity-75' : 'bg-white border-gray-200 shadow-sm'}`}>
            <div className="flex flex-col md:flex-row justify-between gap-4">
              <div className="space-y-3 flex-grow">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-full ${ticket.status === 'resolved' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
                    {ticket.status === 'resolved' ? <CheckCircle size={18} /> : <Clock size={18} />}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 flex items-center gap-2">
                      {ticket.customerName}
                      <span className={`text-[10px] uppercase px-1.5 py-0.5 rounded ${ticket.status === 'resolved' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                        {ticket.status}
                      </span>
                    </h4>
                    <p className="text-[10px] text-gray-400 font-medium uppercase tracking-tighter">
                      Received: {new Date(ticket.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Mail size={14} className="text-gray-400" /> {ticket.email}
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Phone size={14} className="text-gray-400" /> {ticket.phone}
                  </div>
                </div>

                <div className="bg-gray-50 p-3 rounded-lg border border-gray-100 text-sm text-gray-700 italic">
                  <MessageSquare size={14} className="inline mr-2 text-gray-400" />
                  "{ticket.message}"
                </div>
              </div>

              <div className="flex md:flex-col justify-end gap-2 shrink-0">
                {ticket.status === 'pending' && (
                  <button
                    onClick={() => statusMutation.mutate({ id: ticket._id, status: 'resolved' })}
                    className="flex items-center justify-center gap-2 bg-green-500 text-white px-4 py-2 rounded-md text-xs font-bold hover:bg-green-600 transition-colors"
                  >
                    <CheckCircle size={14} /> Resolve
                  </button>
                )}
                <button
                  onClick={() => deleteMutation.mutate(ticket._id)}
                  className="flex items-center justify-center gap-2 bg-white border border-red-200 text-red-500 px-4 py-2 rounded-md text-xs font-bold hover:bg-red-50 transition-colors"
                >
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            </div>
          </div>
        ))}
        {tickets?.length === 0 && <div className="text-center py-10 text-gray-400 italic">No support tickets found.</div>}
      </div>
      {isLoading && <div className="text-center py-10 text-gray-400 italic">Loading tickets...</div>}
    </div>
  );
};

export default AdminTickets;
