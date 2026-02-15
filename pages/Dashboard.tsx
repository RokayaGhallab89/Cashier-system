import React from 'react';
import { useGlobal } from '../context/GlobalContext';
import { TRANSLATIONS, MOCK_SALES_DATA } from '../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { TrendingUp, Users, ShoppingBag, DollarSign, ArrowUpRight, ArrowDownRight, Clock, AlertTriangle } from 'lucide-react';

const StatCard = ({ title, value, change, isPositive, icon: Icon, colorClass }: any) => (
  <div className="bg-white dark:bg-dark-surface p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-xl ${colorClass} bg-opacity-10 text-opacity-100`}>
        <Icon size={24} className={colorClass.replace('bg-', 'text-')} />
      </div>
      <div className={`flex items-center gap-1 text-sm font-medium ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
        {isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
        <span>{change}%</span>
      </div>
    </div>
    <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium">{title}</h3>
    <p className="text-2xl font-bold text-gray-800 dark:text-white mt-1">{value}</p>
  </div>
);

export const DashboardPage = () => {
  const { language, activeShift, products } = useGlobal();
  const t = TRANSLATIONS;

  const lowStockCount = products.filter(p => p.stock <= 10).length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title={t.revenue[language]} 
          value="$12,450" 
          change={12.5} 
          isPositive={true} 
          icon={DollarSign} 
          colorClass="bg-primary-500 text-primary-600" 
        />
        <StatCard 
          title={t.orders[language]} 
          value="450" 
          change={8.2} 
          isPositive={true} 
          icon={ShoppingBag} 
          colorClass="bg-blue-500 text-blue-600" 
        />
        
        {/* Low Stock Card */}
        <div className="bg-white dark:bg-dark-surface p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border">
          <div className="flex justify-between items-start mb-4">
            <div className={`p-3 rounded-xl ${lowStockCount > 0 ? 'bg-red-500 text-red-600' : 'bg-green-500 text-green-600'} bg-opacity-10`}>
              {lowStockCount > 0 ? <AlertTriangle size={24} /> : <ShoppingBag size={24} />}
            </div>
            {lowStockCount > 0 && (
               <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-lg animate-pulse">
                 ACTION NEEDED
               </span>
            )}
          </div>
          <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium">Inventory Alerts</h3>
          <div>
            <p className="text-2xl font-bold text-gray-800 dark:text-white mt-1">{lowStockCount}</p>
            <p className="text-xs text-gray-500 mt-1">Products with Low Stock (≤10)</p>
          </div>
        </div>
        
        {/* Shift Status Card */}
        <div className="bg-white dark:bg-dark-surface p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-xl bg-orange-500 bg-opacity-10 text-orange-600">
              <Clock size={24} />
            </div>
            {activeShift && (
               <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-lg animate-pulse">
                 ACTIVE
               </span>
            )}
          </div>
          <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium">Current Shift</h3>
          {activeShift ? (
            <div>
              <p className="text-2xl font-bold text-gray-800 dark:text-white mt-1">${activeShift.expectedCash.toFixed(2)}</p>
              <p className="text-xs text-gray-500 mt-1">Expected in drawer</p>
            </div>
          ) : (
            <div>
              <p className="text-lg font-bold text-gray-400 mt-1">Closed</p>
              <p className="text-xs text-gray-400 mt-1">Open a shift to start</p>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-dark-surface p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border">
          <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-6">{t.daily_sales[language]}</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_SALES_DATA}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#795548" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#795548" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" opacity={0.5} />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="amount" stroke="#795548" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white dark:bg-dark-surface p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border">
          <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-6">{t.top_products[language]}</h3>
          <div className="space-y-6">
            {[
              { name: 'Espresso', sales: 120, percent: 85 },
              { name: 'Latte', sales: 98, percent: 65 },
              { name: 'Croissant', sales: 75, percent: 45 },
              { name: 'Iced Tea', sales: 45, percent: 25 },
            ].map((item, i) => (
              <div key={i}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{item.name}</span>
                  <span className="text-sm text-gray-500">{item.sales} sold</span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-primary-500 h-2 rounded-full transition-all duration-500" style={{ width: `${item.percent}%` }}></div>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-2.5 text-sm font-medium text-primary-600 bg-primary-50 dark:bg-primary-900/20 rounded-xl hover:bg-primary-100 dark:hover:bg-primary-900/40 transition-colors">
            View Full Report
          </button>
        </div>
      </div>
    </div>
  );
};