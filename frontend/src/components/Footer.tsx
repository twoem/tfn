import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-10 pb-6">
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <img src="/logo.png" alt="Twoem Fibre" className="h-8 brightness-0 invert" />
          <p className="text-gray-400 text-sm leading-tight">
            Specializing in high-performance Fibre Internet Installation. Reliable connectivity for your home and business.
          </p>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/plans" className="hover:text-white">Plans & Pricing</Link></li>
            <li><Link to="/gallery" className="hover:text-white">Our Gallery</Link></li>
            <li><Link to="/news" className="hover:text-white">News & Updates</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-sm uppercase tracking-wider">Contact Us</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li className="flex items-center gap-2"><Phone size={14} /> +27 123 456 789</li>
            <li className="flex items-center gap-2"><Mail size={14} /> info@twoem.co.za</li>
            <li className="flex items-center gap-2"><MapPin size={14} /> Johannesburg, South Africa</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-sm uppercase tracking-wider">Follow Us</h4>
          <div className="flex gap-4">
            <a href="#" className="hover:text-primary transition-colors"><Facebook size={20} /></a>
            <a href="#" className="hover:text-primary transition-colors"><Twitter size={20} /></a>
            <a href="#" className="hover:text-primary transition-colors"><Instagram size={20} /></a>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 md:px-6 mt-10 pt-6 border-t border-gray-800 text-center text-xs text-gray-500">
        &copy; {new Date().getFullYear()} Twoem Fibre Network. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
