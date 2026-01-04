
import React from 'react';
import { UserRole } from '../types';

interface NavbarProps {
  user: { name: string; role: UserRole };
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout }) => {
  return (
    <nav className="bg-white border-b border-gray-100 px-6 py-3 flex justify-between items-center sticky top-0 z-50 shadow-sm">
      <div className="flex items-center space-x-4">
        <div className="flex items-center">
          <div className="bg-[#0073b1] text-white px-3 py-1 rounded-lg font-black text-xl shadow-sm">
            ESI
          </div>
          <div className="ml-4 border-l border-gray-200 pl-4 hidden sm:block">
            <h1 className="text-sm font-black text-gray-800 uppercase tracking-tighter leading-none">Gestion des Absences</h1>
            <p className="text-[10px] text-blue-600 font-bold uppercase tracking-widest mt-1">Espace {user.role === 'admin' ? 'Administration' : 'Étudiant'}</p>
          </div>
        </div>
      </div>
      
      <div className="flex items-center space-x-6">
        <div className="text-right hidden md:block">
          <p className="text-sm font-black text-gray-900 leading-none">{user.name}</p>
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">Session Active</p>
        </div>
        <button 
          onClick={onLogout}
          className="px-5 py-2 bg-gray-50 hover:bg-rose-50 hover:text-rose-600 text-gray-500 rounded-xl text-xs font-black uppercase tracking-widest transition-all border border-gray-100"
        >
          Quitter
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
