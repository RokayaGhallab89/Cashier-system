import React from 'react';
import { useGlobal } from '../context/GlobalContext';
import { TRANSLATIONS } from '../constants';
import { ShoppingBag, Shield, User, Users } from 'lucide-react';

export const LoginPage = () => {
  const { login, language } = useGlobal();
  const t = TRANSLATIONS;

  const handleLogin = (role: 'admin' | 'manager' | 'cashier') => {
    login(role);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-bg flex items-center justify-center p-4">
      <div className="bg-white dark:bg-dark-surface w-full max-w-md p-8 rounded-3xl shadow-xl border border-gray-100 dark:border-dark-border">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-primary-600 rounded-2xl flex items-center justify-center mb-4 text-white shadow-lg shadow-primary-500/30">
            <ShoppingBag size={32} />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">OmniPOS</h1>
          <p className="text-gray-500 mt-2 text-center">{t.login_title[language]}</p>
        </div>

        <div className="space-y-4">
           <p className="text-sm font-medium text-gray-500 dark:text-gray-400 text-center mb-4">{t.login_as[language]}</p>
           
           <button 
             onClick={() => handleLogin('admin')}
             className="w-full flex items-center p-4 rounded-xl border border-gray-200 dark:border-dark-border hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/10 transition-all group"
           >
             <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white transition-colors">
               <Shield size={20} />
             </div>
             <div className="ps-4 text-start">
               <p className="font-bold text-gray-900 dark:text-white group-hover:text-primary-700 dark:group-hover:text-primary-300">{t.role_admin[language]}</p>
               <p className="text-xs text-gray-500">Full Access</p>
             </div>
           </button>

           <button 
             onClick={() => handleLogin('manager')}
             className="w-full flex items-center p-4 rounded-xl border border-gray-200 dark:border-dark-border hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/10 transition-all group"
           >
             <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
               <Users size={20} />
             </div>
             <div className="ps-4 text-start">
               <p className="font-bold text-gray-900 dark:text-white group-hover:text-primary-700 dark:group-hover:text-primary-300">{t.role_manager[language]}</p>
               <p className="text-xs text-gray-500">Reports & Management</p>
             </div>
           </button>

           <button 
             onClick={() => handleLogin('cashier')}
             className="w-full flex items-center p-4 rounded-xl border border-gray-200 dark:border-dark-border hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/10 transition-all group"
           >
             <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-colors">
               <User size={20} />
             </div>
             <div className="ps-4 text-start">
               <p className="font-bold text-gray-900 dark:text-white group-hover:text-primary-700 dark:group-hover:text-primary-300">{t.role_cashier[language]}</p>
               <p className="text-xs text-gray-500">POS & Sales Only</p>
             </div>
           </button>
        </div>

        <div className="mt-8 text-center text-sm text-gray-400">
          © 2024 OmniPOS Systems Inc.
        </div>
      </div>
    </div>
  );
};