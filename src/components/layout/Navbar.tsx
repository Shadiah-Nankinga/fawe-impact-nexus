import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, ChevronDown, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Who We Are', path: '/who-we-are' },
  { name: 'Our Programs', path: '/programs' },
  { name: 'Our Approaches', path: '/approaches' },
  { name: 'Media Center', path: '/media' },
  { name: 'Resources', path: '/resources' },
  { name: 'Get Involved', path: '/get-involved' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-12 h-12 bg-primary flex items-center justify-center rounded-lg text-white font-bold text-2xl shadow-lg">
                F
              </div>
              <div className="hidden md:block">
                <span className="text-xl font-bold tracking-tight text-gray-900">FAWE</span>
                <span className="block text-[10px] text-primary font-bold uppercase tracking-widest leading-none">Uganda Chapter</span>
              </div>
            </Link>
          </div>

          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  cn(
                    "px-3 py-2 rounded-md text-sm font-medium transition-colors hover:text-primary",
                    isActive ? "text-primary bg-primary/5" : "text-gray-600"
                  )
                }
              >
                {item.name}
              </NavLink>
            ))}
            <div className="h-6 w-[1px] bg-gray-200 mx-2" />
            <Link to="/admin">
              <Button variant="ghost" size="sm" className="text-gray-600 hover:text-primary">
                <User className="w-4 h-4 mr-2" />
                Admin
              </Button>
            </Link>
          </div>

          <div className="flex lg:hidden items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-b border-gray-100 animate-in slide-in-from-top duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "block px-3 py-2 rounded-md text-base font-medium transition-colors",
                    isActive ? "text-primary bg-primary/5" : "text-gray-600 hover:text-primary hover:bg-gray-50"
                  )
                }
              >
                {item.name}
              </NavLink>
            ))}
            <Link
              to="/admin"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-primary hover:bg-gray-50"
            >
              Admin Dashboard
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
