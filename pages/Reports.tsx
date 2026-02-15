import React, { useState } from 'react';
import { useGlobal } from '../context/GlobalContext';
import { TRANSLATIONS } from '../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell, Legend } from 'recharts';
import { Calendar, Download, TrendingUp, DollarSign, PieChart as PieIcon, Users, FileText, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const COLORS = ['#795548', '#8d6e63', '#a1887f', '#d7ccc8'];

// Mock Data for detailed reports
const DETAILED_SALES_DATA = [
  { date: '01/10', revenue: 4000, cost: 1200, profit: 2800 },
  { date: '02/10', revenue: 3000, cost: 1000, profit: 2000 },
  { date: '03/10', revenue: 2000, cost: 800, profit: 1200 },
  { date: '04/10', revenue: 2780, cost: 950, profit: 1830 },
  { date: '05/10', revenue: 1890, cost: 700, profit: 1190 },
  { date: '06/10', revenue: 2390, cost: 900, profit: 1490 },
  { date: '07/10', revenue: 3490, cost: 1100, profit: 2390 },
];

const TOP_PRODUCTS_DATA = [
  { id: 1, name: 'Espresso', category: 'Coffee', sold: 450, revenue: 1575, profit: 1215 },
  { id: 2, name: 'Latte', category: 'Coffee', sold: 320, revenue: 1520, profit: 1104 },
  { id: 3, name: 'Croissant', category: 'Bakery', sold: 210, revenue: 525, profit: 420 },
  { id: 4, name: 'Orange Juice', category: 'Drinks', sold: 150, revenue: 750, profit: 525 },
  { id: 5, name: 'Muffin', category: 'Bakery', sold: 120, revenue: 360, profit: 288 },
];

const CASHIER_PERFORMANCE_DATA = [
  { id: 1, name: 'Ahmed Al-Rashid', transactions: 145, total: 3200, avg: 22.06 },
  { id: 2, name: 'Sarah Jones', transactions: 120, total: 2800, avg: 23.33 },
  { id: 3, name: 'Mike Chen', transactions: 98, total: 1950, avg: 19.89 },
];

const TAX_DATA = [
  { name: 'Taxable Sales', value: 7950 },
  { name: 'Tax Collected (15%)', value: 1192.50 },
];

export const ReportsPage = () => {
  const { language } = useGlobal();
  const t = TRANSLATIONS;
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'staff' | 'tax'>('overview');
  const [dateRange, setDateRange] = useState('Last 7 Days');

  const TabButton = ({ id, label, icon: Icon }: any) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center gap-2 px-5 py-3 font-medium transition-all rounded-xl ${
        activeTab === id 
        ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30' 
        : 'bg-white dark:bg-dark-surface text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
      }`}
    >
      <Icon size={18} />
      <span>{label}</span>
    </button>
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <FileText className="text-primary-600" />
            {t.reports[language]}
          </h1>
          <p className="text-gray-500 text-sm mt-1">Financial analytics and performance tracking</p>
        </div>
        
        <div className="flex gap-3">
          <div className="flex items-center gap-2 bg-white dark:bg-dark-surface px-4 py-2 rounded-xl border border-gray-200 dark:border-dark-border shadow-sm text-gray-700 dark:text-gray-200 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800">
            <Calendar size={18} />
            <span className="text-sm font-medium">{dateRange}</span>
          </div>
          <button className="flex items-center gap-2 bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300 px-4 py-2 rounded-xl font-medium hover:bg-primary-100 dark:hover:bg-primary-900/40 transition-colors">
            <Download size={18} />
            <span className="hidden sm:inline">{t.export_csv[language]}</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 pb-2">
        <TabButton id="overview" label="Financial Overview" icon={TrendingUp} />
        <TabButton id="products" label="Product Performance" icon={PieIcon} />
        <TabButton id="staff" label="Cashier Efficiency" icon={Users} />
        <TabButton id="tax" label="Tax Report" icon={DollarSign} />
      </div>

      {/* Overview Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white dark:bg-dark-surface p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border">
              <p className="text-gray-500 text-xs font-bold uppercase">{t.revenue[language]}</p>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-2">$19,550.00</h3>
              <p className="text-green-500 text-xs mt-2 flex items-center gap-1"><ArrowUpRight size={14} /> +12.5% vs last week</p>
            </div>
            <div className="bg-white dark:bg-dark-surface p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border">
              <p className="text-gray-500 text-xs font-bold uppercase">{t.total_cost[language]}</p>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-2">$6,650.00</h3>
              <p className="text-red-500 text-xs mt-2 flex items-center gap-1"><ArrowUpRight size={14} /> +5.2% vs last week</p>
            </div>
            <div className="bg-white dark:bg-dark-surface p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border">
              <p className="text-gray-500 text-xs font-bold uppercase">{t.gross_profit[language]}</p>
              <h3 className="text-2xl font-bold text-primary-600 mt-2">$12,900.00</h3>
              <p className="text-green-500 text-xs mt-2 flex items-center gap-1"><ArrowUpRight size={14} /> +18.2% vs last week</p>
            </div>
            <div className="bg-white dark:bg-dark-surface p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border">
              <p className="text-gray-500 text-xs font-bold uppercase">{t.tax_collected[language]}</p>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-2">$2,932.50</h3>
              <p className="text-gray-400 text-xs mt-2">Rate: 15%</p>
            </div>
          </div>

          {/* Revenue vs Profit Chart */}
          <div className="bg-white dark:bg-dark-surface p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border h-96">
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-6">Revenue vs Profit Analysis</h3>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={DETAILED_SALES_DATA}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#795548" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#795548" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" opacity={0.5} />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="revenue" stackId="1" stroke="#795548" fill="url(#colorRevenue)" name="Revenue" />
                <Area type="monotone" dataKey="profit" stackId="2" stroke="#10b981" fill="url(#colorProfit)" name="Gross Profit" />
                <Legend iconType="circle" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Products Tab Content */}
      {activeTab === 'products' && (
        <div className="bg-white dark:bg-dark-surface rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="p-6 border-b border-gray-100 dark:border-dark-border">
            <h3 className="text-lg font-bold text-gray-800 dark:text-white">{t.top_products[language]}</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 dark:bg-dark-bg text-gray-500 uppercase text-xs font-semibold">
                <tr>
                  <th className="px-6 py-4">Product Name</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4 text-center">Qty Sold</th>
                  <th className="px-6 py-4 text-end">Revenue</th>
                  <th className="px-6 py-4 text-end">Profit</th>
                  <th className="px-6 py-4 text-end">Margin</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-dark-border">
                {TOP_PRODUCTS_DATA.map((product) => {
                  const margin = (product.profit / product.revenue) * 100;
                  return (
                    <tr key={product.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                      <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{product.name}</td>
                      <td className="px-6 py-4 text-gray-500">{product.category}</td>
                      <td className="px-6 py-4 text-center font-bold">{product.sold}</td>
                      <td className="px-6 py-4 text-end text-gray-900 dark:text-white font-medium">${product.revenue.toFixed(2)}</td>
                      <td className="px-6 py-4 text-end text-green-600 font-medium">${product.profit.toFixed(2)}</td>
                      <td className="px-6 py-4 text-end">
                        <span className={`px-2 py-1 rounded text-xs font-bold ${margin > 50 ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                          {margin.toFixed(1)}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Staff Tab Content */}
      {activeTab === 'staff' && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
             <div className="bg-white dark:bg-dark-surface p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border h-80">
                <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">Sales Share by Cashier</h3>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={CASHIER_PERFORMANCE_DATA}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      fill="#8884d8"
                      paddingAngle={5}
                      dataKey="total"
                    >
                      {CASHIER_PERFORMANCE_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
             </div>
             <div className="bg-white dark:bg-dark-surface rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border overflow-hidden">
                <div className="p-6 border-b border-gray-100 dark:border-dark-border">
                  <h3 className="text-lg font-bold text-gray-800 dark:text-white">{t.cashier_performance[language]}</h3>
                </div>
                <table className="w-full text-left">
                  <thead className="bg-gray-50 dark:bg-dark-bg text-gray-500 uppercase text-xs font-semibold">
                    <tr>
                      <th className="px-6 py-4">Cashier</th>
                      <th className="px-6 py-4 text-center">Txns</th>
                      <th className="px-6 py-4 text-end">Total Sales</th>
                      <th className="px-6 py-4 text-end">Avg. Order</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-dark-border">
                    {CASHIER_PERFORMANCE_DATA.map((cashier) => (
                      <tr key={cashier.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                        <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{cashier.name}</td>
                        <td className="px-6 py-4 text-center">{cashier.transactions}</td>
                        <td className="px-6 py-4 text-end font-bold text-primary-600">${cashier.total.toFixed(2)}</td>
                        <td className="px-6 py-4 text-end text-gray-500">${cashier.avg.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
             </div>
           </div>
        </div>
      )}

      {/* Tax Tab Content */}
      {activeTab === 'tax' && (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
           <div className="bg-white dark:bg-dark-surface p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border max-w-2xl mx-auto">
              <div className="flex justify-between items-center mb-8 pb-4 border-b border-gray-100 dark:border-dark-border">
                 <h2 className="text-xl font-bold text-gray-900 dark:text-white">Tax Summary Report</h2>
                 <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm text-gray-600 dark:text-gray-300">Oct 2023</span>
              </div>
              
              <div className="space-y-6">
                 <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-400">Total Taxable Sales</span>
                    <span className="text-xl font-bold text-gray-900 dark:text-white">${TAX_DATA[0].value.toFixed(2)}</span>
                 </div>
                 <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-400">Tax Rate</span>
                    <span className="text-xl font-bold text-gray-900 dark:text-white">15%</span>
                 </div>
                 <div className="my-4 border-t border-dashed border-gray-200 dark:border-dark-border"></div>
                 <div className="flex justify-between items-center p-4 bg-primary-50 dark:bg-primary-900/20 rounded-xl">
                    <span className="text-primary-800 dark:text-primary-300 font-bold">Total Tax Collected</span>
                    <span className="text-2xl font-bold text-primary-700 dark:text-primary-400">${TAX_DATA[1].value.toFixed(2)}</span>
                 </div>
              </div>

              <button className="w-full mt-8 py-3 bg-gray-900 dark:bg-gray-700 text-white rounded-xl font-bold hover:bg-gray-800 dark:hover:bg-gray-600 flex items-center justify-center gap-2 transition-colors">
                <Download size={20} />
                Download Official Tax Report
              </button>
           </div>
        </div>
      )}
    </div>
  );
};