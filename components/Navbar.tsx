
import React from 'react';
import { User, UserRole } from '../types';
import { LogOut, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  user: User | null;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout }) => {
  if (!user) return null;

  return (
    <nav className="bg-beige-50 border-b border-beige-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <div className="bg-brown-600 p-1.5 rounded-lg shadow-sm">
              <ShieldCheck className="text-white" size={24} />
            </div>
            <span className="text-xl font-bold text-brown-800 tracking-tight">
              DuesClear
            </span>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex flex-col items-end">
              <span className="font-semibold text-stone-800 text-sm">{user.name}</span>
              <span className="text-xs text-stone-500 font-medium">
                {user.role === UserRole.FACULTY ? `Faculty • ${user.department}` : `Student • ${user.rollNumber}`}
              </span>
            </div>
            
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-brown-600 hover:bg-beige-200 rounded-full transition-colors border border-transparent hover:border-beige-300"
            >
              <LogOut size={18} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
