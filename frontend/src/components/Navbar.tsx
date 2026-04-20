import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="bg-white/80 backdrop-blur-xl border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center group">
            <img src="/logo.png" alt="Twoem Fibre" className="h-8 w-auto transition-transform group-hover:scale-105" />
          </Link>

          <div className="hidden md:flex space-x-1 items-center">
            {[
              { name: 'Home', path: '/' },
              { name: 'Plans', path: '/plans' },
              { name: 'Gallery', path: '/gallery' },
              { name: 'News', path: '/news' },
              { name: 'Contact', path: '/contact' },
            ].map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({isActive}) => `px-4 py-2 rounded-lg text-sm font-bold transition-all ${isActive ? 'text-primary bg-primary/5' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}
              >
                {link.name}
              </NavLink>
            ))}
            <div className="pl-4">
              <Link to="/contact" className="bg-gray-900 text-white px-5 py-2.5 rounded-xl text-sm font-black hover:bg-black transition-all flex items-center gap-2 shadow-lg shadow-gray-200">
                Get Connected <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-900 p-2 bg-gray-50 rounded-lg">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 py-4 px-4 space-y-2 shadow-2xl animate-in slide-in-from-top duration-300">
          {[
              { name: 'Home', path: '/' },
              { name: 'Plans', path: '/plans' },
              { name: 'Gallery', path: '/gallery' },
              { name: 'News', path: '/news' },
              { name: 'Contact', path: '/contact' },
            ].map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({isActive}) => `block py-3 px-4 rounded-xl text-lg font-black ${isActive ? 'text-primary bg-primary/5' : 'text-gray-900'}`}
              >
                {link.name}
              </NavLink>
            ))}
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="block bg-primary text-white py-4 px-4 rounded-xl text-center font-black text-lg shadow-xl shadow-primary/20"
            >
              Get Connected Now
            </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
