
import React, { useState } from 'react';
import { UserRole } from '../types';

interface LoginPageProps {
  onLogin: (name: string, role: UserRole, password?: string) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [role, setRole] = useState<UserRole>('student');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    if (!password) {
      alert("Veuillez entrer un mot de passe.");
      return;
    }
    onLogin(name, role, password);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50 px-4 py-12">
      <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-blue-100/50 w-full max-w-md border border-gray-50 transform transition-all">
        <div className="text-center mb-10">
          <div className="inline-block mb-6 p-4 bg-blue-50 rounded-3xl">
            <svg className="w-12 h-12 text-[#0073b1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 14l9-5-9-5-9 5 9 5z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
            </svg>
          </div>
          <h2 className="text-3xl font-black text-gray-900 mb-2 tracking-tight uppercase">Portail ESI</h2>
          <p className="text-gray-400 font-bold text-xs uppercase tracking-[0.2em]">Gestion de Scolarité</p>
        </div>

        <div className="flex p-1.5 bg-gray-50 rounded-2xl mb-8 border border-gray-100">
          <button
            onClick={() => { setRole('student'); setName(''); setPassword(''); }}
            className={`flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-xl transition-all ${
              role === 'student' ? 'bg-white shadow-lg text-blue-600 border border-gray-100' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            Étudiant
          </button>
          <button
            onClick={() => { setRole('admin'); setName(''); setPassword(''); }}
            className={`flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-xl transition-all ${
              role === 'admin' ? 'bg-white shadow-lg text-blue-600 border border-gray-100' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            Admin
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative group">
            <label className="block text-[10px] font-black text-gray-400 mb-2 uppercase tracking-widest ml-1">
              {role === 'admin' ? "Compte Administrateur" : "Nom Complet Étudiant"}
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={role === 'admin' ? "admin" : "Ex: Mehdi Alaoui"}
              className="w-full px-6 py-4 rounded-2xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:ring-4 focus:ring-blue-50 focus:border-blue-500 transition-all outline-none font-bold text-gray-700"
              required
            />
          </div>

          <div className="relative group">
            <label className="block text-[10px] font-black text-gray-400 mb-2 uppercase tracking-widest ml-1">
              Mot de passe
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-6 py-4 rounded-2xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:ring-4 focus:ring-blue-50 focus:border-blue-500 transition-all outline-none font-bold text-gray-700"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#0073b1] hover:bg-[#005c8d] text-white font-black py-5 rounded-2xl shadow-xl shadow-blue-100 transition-all transform active:scale-[0.98] uppercase tracking-[0.15em] text-sm"
          >
            Accéder au tableau
          </button>
        </form>

        <div className="mt-12 pt-8 border-t border-gray-50 text-center">
          <div className="flex items-center justify-center space-x-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
            <span>Espace Sécurisé - ESI Rabat</span>
          </div>
          {role === 'admin' && (
            <p className="mt-2 text-[9px] text-blue-400 font-bold italic">Rappel : admin / admin123</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
