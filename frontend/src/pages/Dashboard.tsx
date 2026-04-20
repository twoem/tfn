import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import {
  Wifi,
  Image as ImageIcon,
  Newspaper,
  Ticket as TicketIcon,
  Users,
  TrendingUp,
  Activity
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { token } = useAuth();
  const axiosConfig = { headers: { Authorization: `Bearer ${token}` } };

  const { data: plans } = useQuery({ queryKey: ['admin-plans'], queryFn: () => axios.get('/api/plans').then(res => res.data) });
  const { data: gallery } = useQuery({ queryKey: ['admin-gallery'], queryFn: () => axios.get('/api/gallery').then(res => res.data) });
  const { data: news } = useQuery({ queryKey: ['admin-news'], queryFn: () => axios.get('/api/news').then(res => res.data) });
  const { data: tickets } = useQuery({ queryKey: ['admin-tickets'], queryFn: () => axios.get('/api/tickets', axiosConfig).then(res => res.data) });

  const stats = [
    { name: 'Total Plans', value: plans?.length || 0, icon: Wifi, color: 'text-blue-600', bg: 'bg-blue-50' },
    { name: 'Gallery Items', value: gallery?.length || 0, icon: ImageIcon, color: 'text-green-600', bg: 'bg-green-50' },
    { name: 'News Articles', value: news?.length || 0, icon: Newspaper, color: 'text-purple-600', bg: 'bg-purple-50' },
    { name: 'Open Tickets', value: tickets?.filter((t: any) => t.status === 'pending').length || 0, icon: TicketIcon, color: 'text-orange-600', bg: 'bg-orange-50' },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
            <div className={`${stat.bg} ${stat.color} p-3 rounded-lg`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">{stat.name}</p>
              <p className="text-2xl font-black text-gray-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-bold text-gray-900 flex items-center gap-2">
              <Activity size={18} className="text-primary" /> Recent Activity
            </h4>
          </div>
          <div className="space-y-4">
            <p className="text-sm text-gray-500 italic">System monitoring active. All services operational.</p>
            <div className="border-l-2 border-primary pl-4 py-1">
              <p className="text-sm font-bold">New Ticket Received</p>
              <p className="text-xs text-gray-400">Just now</p>
            </div>
            <div className="border-l-2 border-gray-200 pl-4 py-1">
              <p className="text-sm font-bold text-gray-600">Gallery Updated</p>
              <p className="text-xs text-gray-400">2 hours ago</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-bold text-gray-900 flex items-center gap-2">
              <TrendingUp size={18} className="text-secondary" /> Network Status
            </h4>
          </div>
          <div className="space-y-4">
             <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">Core Network</span>
                <span className="text-secondary font-bold">100% Online</span>
             </div>
             <div className="w-full bg-gray-100 rounded-full h-1.5">
                <div className="bg-secondary h-1.5 rounded-full" style={{ width: '100%' }}></div>
             </div>
             <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">SMTP Relay (Brevo)</span>
                <span className="text-secondary font-bold">Connected</span>
             </div>
             <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">Cloudinary API</span>
                <span className="text-secondary font-bold">Active</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
