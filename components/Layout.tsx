import React, { useEffect } from 'react';
import { useGlobal } from '../context/GlobalContext';
import { TRANSLATIONS, PERMISSIONS } from '../constants';
import { ToastItem } from './Common';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  BarChart3, 
  Settings, 
  LogOut, 
  Menu, 
  Moon, 
  Sun, 
  Globe,
  Bell,
  Clock,
  Users,
  Receipt
} from 'lucide-react';
import { useLocation, Link } from 'react-router-dom';

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const { 
    language, setLanguage, 
    theme, toggleTheme, 
    user, logout, 
    sidebarOpen, toggleSidebar, closeSidebarMobile,
    hasPermission,
    toasts, removeToast
  } = useGlobal();
  
  const t = TRANSLATIONS;
  const location = useLocation();

  // Close sidebar on mobile route change
  useEffect(() => {
    closeSidebarMobile();
  }, [location, closeSidebarMobile]);

  const isActive = (path: string) => location.pathname === path;

  const NavItem = ({ path, icon: Icon, label }: { path: string, icon: any, label: string }) => (
    <Link 
      to={path} 
      onClick={closeSidebarMobile}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
        isActive(path) 
          ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30' 
          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-dark-surface'
      }`}
    >
      <Icon size={20} className="shrink-0" />
      <span className={`${!sidebarOpen && 'hidden md:hidden'} whitespace-nowrap font-medium duration-200`}>{label}</span>
    </Link>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-dark-bg">
      {/* Toast Container */}
      <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none">
        {toasts.map(toast => (
          <div key={toast.id} className="pointer-events-auto">
             <ToastItem toast={toast} onClose={removeToast} />
          </div>
        ))}
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden animate-in fade-in duration-200"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`
          fixed md:static inset-y-0 left-0 z-50
          bg-white dark:bg-dark-surface border-e border-gray-200 dark:border-dark-border
          transition-all duration-300 ease-in-out flex flex-col
          ${sidebarOpen ? 'translate-x-0 w-64' : '-translate-x-full md:translate-x-0 md:w-20'}
        `}
      >
        <div className="h-16 flex items-center justify-center border-b border-gray-100 dark:border-dark-border px-4">
          <div className="flex items-center gap-2 font-bold text-xl text-primary-600 overflow-hidden whitespace-nowrap">
             <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center text-white shrink-0">
               P
             </div>
             <span className={`${!sidebarOpen && 'hidden md:hidden'} text-gray-800 dark:text-white tracking-tight transition-opacity duration-200`}>OmniPOS</span>
          </div>
        </div>

        <nav className="flex-1 px-3 py-6 space-y-2 overflow-y-auto no-scrollbar">
          {hasPermission(PERMISSIONS.VIEW_DASHBOARD) && (
            <NavItem path="/" icon={LayoutDashboard} label={t.dashboard[language]} />
          )}
          {hasPermission(PERMISSIONS.POS_ACCESS) && (
            <NavItem path="/pos" icon={ShoppingCart} label={t.pos[language]} />
          )}
          {hasPermission(PERMISSIONS.VIEW_INVOICES) && (
            <NavItem path="/invoices" icon={Receipt} label={t.invoices[language]} />
          )}
          {hasPermission(PERMISSIONS.MANAGE_PRODUCTS) && (
            <NavItem path="/products" icon={Package} label={t.products[language]} />
          )}
          {hasPermission(PERMISSIONS.MANAGE_CUSTOMERS) && (
            <NavItem path="/customers" icon={Users} label={t.customers[language]} />
          )}
          <NavItem path="/shifts" icon={Clock} label={t.shifts[language]} />
          {hasPermission(PERMISSIONS.VIEW_REPORTS) && (
            <NavItem path="/reports" icon={BarChart3} label={t.reports[language]} />
          )}
          {hasPermission(PERMISSIONS.MANAGE_SETTINGS) && (
            <NavItem path="/settings" icon={Settings} label={t.settings[language]} />
          )}
        </nav>

        <div className="p-4 border-t border-gray-100 dark:border-dark-border">
          <button 
            onClick={logout}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors"
          >
            <LogOut size={20} className="shrink-0" />
            <span className={`${!sidebarOpen && 'hidden md:hidden'} font-medium whitespace-nowrap`}>{t.logout[language]}</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden w-full relative">
        {/* Header */}
        <header className="h-16 bg-white dark:bg-dark-surface border-b border-gray-200 dark:border-dark-border flex items-center justify-between px-4 sm:px-6 z-10 shrink-0">
          <div className="flex items-center gap-4">
             <button onClick={toggleSidebar} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors">
              <Menu size={20} />
            </button>
            <h1 className="text-lg font-bold text-gray-800 dark:text-white md:hidden">OmniPOS</h1>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
             {/* Language Toggle */}
            <button 
              onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-dark-border text-xs sm:text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors dark:text-gray-300"
            >
              <Globe size={16} />
              <span className="hidden sm:inline">{language === 'en' ? 'Arabic' : 'English'}</span>
            </button>

            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-yellow-400 transition-colors"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            {/* Notifications */}
            <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-dark-surface"></span>
            </button>

            {/* User Profile */}
            <div className="flex items-center gap-3 ps-2 sm:ps-4 border-s border-gray-200 dark:border-dark-border">
              <img src={user?.avatar} alt="User" className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gray-200 object-cover" />
              <div className="hidden sm:block text-sm">
                <p className="font-semibold text-gray-800 dark:text-white">{user?.name}</p>
                <p className="text-gray-500 text-xs capitalize">{user?.role}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 dark:bg-dark-bg p-4 sm:p-6 relative">
          {children}
        </main>
      </div>
    </div>
  );
};