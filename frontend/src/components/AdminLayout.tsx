import React from 'react';
import { Link, NavLink, useNavigate, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  Wifi,
  Image,
  Newspaper,
  Ticket,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const AdminLayout = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Plans', path: '/admin/plans', icon: Wifi },
    { name: 'Gallery', path: '/admin/gallery', icon: Image },
    { name: 'News', path: '/admin/news', icon: Newspaper },
    { name: 'Tickets', path: '/admin/tickets', icon: Ticket },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white fixed h-full z-30">
        <div className="p-4 flex items-center gap-3 border-b border-gray-800">
          <img src="/logo.png" alt="Logo" className="h-6 brightness-0 invert" />
          <span className="font-bold text-xs uppercase tracking-widest text-gray-400">Admin</span>
        </div>

        <nav className="mt-6 px-3 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center justify-between px-3 py-2 rounded-md transition-colors text-sm font-medium ${
                  isActive ? 'bg-primary text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                }`
              }
            >
              <div className="flex items-center gap-3">
                <item.icon size={18} />
                {item.name}
              </div>
              <ChevronRight size={14} className="opacity-50" />
            </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-gray-800">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 text-gray-400 hover:text-red-400 transition-colors text-sm font-medium w-full"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow ml-64 p-8">
        <header className="mb-8 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Admin Control Panel</h2>
          <div className="flex items-center gap-4">
            <span className="text-xs font-medium text-gray-500 bg-white px-2 py-1 rounded border border-gray-200">System Online</span>
          </div>
        </header>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
