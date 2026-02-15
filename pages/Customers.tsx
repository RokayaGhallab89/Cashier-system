import React, { useState } from 'react';
import { useGlobal } from '../context/GlobalContext';
import { TRANSLATIONS } from '../constants';
import { Search, Plus, User, Phone, Mail, Award, Calendar, ShoppingBag, X } from 'lucide-react';
import { Customer } from '../types';

export const CustomersPage = () => {
  const { language, customers, addCustomer, orders } = useGlobal();
  const t = TRANSLATIONS;
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  // Form State
  const [newCustomer, setNewCustomer] = useState({ name: '', phone: '', email: '' });

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.phone.includes(searchQuery)
  );

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const customer: Customer = {
      id: Math.random().toString(36).substr(2, 9),
      ...newCustomer,
      totalSpent: 0,
      visits: 0,
      loyaltyPoints: 0
    };
    addCustomer(customer);
    setShowAddModal(false);
    setNewCustomer({ name: '', phone: '', email: '' });
  };

  const customerOrders = orders.filter(o => o.customerId === selectedCustomer?.id);

  return (
    <div className="h-full flex flex-col gap-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <User className="text-primary-600" />
          {t.customer_list[language]}
        </h1>
        <button 
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-primary-600 text-white px-5 py-2.5 rounded-xl font-medium hover:bg-primary-700 transition-colors shadow-lg shadow-primary-500/30"
        >
          <Plus size={20} />
          <span>{t.add_customer[language]}</span>
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 h-full min-h-0">
        {/* List Section */}
        <div className="flex-1 bg-white dark:bg-dark-surface rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border flex flex-col overflow-hidden">
          <div className="p-4 border-b border-gray-100 dark:border-dark-border">
            <div className="relative">
              <Search className="absolute top-1/2 start-3 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search by name or phone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full ps-10 pe-4 py-3 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white"
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto">
             <table className="w-full text-left border-collapse">
               <thead className="bg-gray-50 dark:bg-dark-bg text-gray-500 uppercase text-xs font-semibold sticky top-0">
                 <tr>
                   <th className="px-6 py-4">Name</th>
                   <th className="px-6 py-4">Contact</th>
                   <th className="px-6 py-4 text-center">Loyalty</th>
                   <th className="px-6 py-4 text-end">Spent</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-gray-100 dark:divide-dark-border">
                 {filteredCustomers.map(customer => (
                   <tr 
                     key={customer.id} 
                     onClick={() => setSelectedCustomer(customer)}
                     className={`cursor-pointer transition-colors ${selectedCustomer?.id === customer.id ? 'bg-primary-50 dark:bg-primary-900/10' : 'hover:bg-gray-50 dark:hover:bg-gray-800/50'}`}
                   >
                     <td className="px-6 py-4">
                       <div className="font-medium text-gray-900 dark:text-white">{customer.name}</div>
                       <div className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                          <Calendar size={12} /> Last: {customer.lastVisit ? new Date(customer.lastVisit).toLocaleDateString() : 'Never'}
                       </div>
                     </td>
                     <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                       <div className="flex items-center gap-2"><Phone size={14} /> {customer.phone}</div>
                       {customer.email && <div className="flex items-center gap-2 mt-1"><Mail size={14} /> {customer.email}</div>}
                     </td>
                     <td className="px-6 py-4 text-center">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-yellow-50 text-yellow-700 text-xs font-bold border border-yellow-100">
                          <Award size={12} /> {customer.loyaltyPoints}
                        </span>
                     </td>
                     <td className="px-6 py-4 text-end font-bold text-gray-900 dark:text-white">
                       ${customer.totalSpent.toFixed(2)}
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
          </div>
        </div>

        {/* Details Section */}
        {selectedCustomer ? (
          <div className="w-full lg:w-96 bg-white dark:bg-dark-surface rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border flex flex-col overflow-hidden animate-in slide-in-from-right-4 fade-in duration-300">
             <div className="p-6 bg-gradient-to-br from-gray-900 to-gray-800 text-white relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10">
                 <User size={120} />
               </div>
               <div className="relative z-10">
                 <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-2xl font-bold mb-4">
                   {selectedCustomer.name.charAt(0)}
                 </div>
                 <h2 className="text-xl font-bold">{selectedCustomer.name}</h2>
                 <p className="text-gray-300 text-sm mt-1">{selectedCustomer.phone}</p>
                 <div className="flex gap-4 mt-6">
                   <div>
                     <p className="text-xs text-gray-400 uppercase">Points</p>
                     <p className="text-2xl font-bold text-yellow-400">{selectedCustomer.loyaltyPoints}</p>
                   </div>
                   <div>
                     <p className="text-xs text-gray-400 uppercase">Visits</p>
                     <p className="text-2xl font-bold">{selectedCustomer.visits}</p>
                   </div>
                   <div>
                     <p className="text-xs text-gray-400 uppercase">Total</p>
                     <p className="text-2xl font-bold">${selectedCustomer.totalSpent.toFixed(0)}</p>
                   </div>
                 </div>
               </div>
             </div>

             <div className="p-4 border-b border-gray-100 dark:border-dark-border bg-gray-50/50 dark:bg-dark-bg/50">
               <h3 className="font-bold text-gray-800 dark:text-white flex items-center gap-2">
                 <ShoppingBag size={18} /> Purchase History
               </h3>
             </div>

             <div className="flex-1 overflow-y-auto p-4 space-y-4">
               {customerOrders.length > 0 ? (
                 customerOrders.map(order => (
                   <div key={order.id} className="bg-white dark:bg-dark-bg p-4 rounded-xl border border-gray-100 dark:border-dark-border">
                     <div className="flex justify-between items-start mb-2">
                       <div>
                         <p className="text-xs text-gray-500">{new Date(order.timestamp).toLocaleString()}</p>
                         <p className="text-sm font-bold text-gray-900 dark:text-white mt-1">Order #{order.id.toUpperCase()}</p>
                       </div>
                       <span className="text-primary-600 font-bold">${order.total.toFixed(2)}</span>
                     </div>
                     <div className="text-xs text-gray-500 mt-2">
                       {order.items.map(i => `${i.quantity}x ${i.name[language]}`).join(', ')}
                     </div>
                   </div>
                 ))
               ) : (
                 <div className="text-center text-gray-400 py-8">
                   No purchase history found.
                 </div>
               )}
             </div>
             
             <button 
                onClick={() => setSelectedCustomer(null)}
                className="m-4 py-2 border border-gray-200 dark:border-dark-border rounded-xl text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 lg:hidden"
              >
                Close Details
              </button>
          </div>
        ) : (
          <div className="hidden lg:flex w-96 items-center justify-center text-gray-400 bg-gray-50 dark:bg-dark-bg/50 rounded-2xl border-2 border-dashed border-gray-200 dark:border-dark-border">
            <div className="text-center p-6">
              <User size={48} className="mx-auto mb-4 opacity-50" />
              <p>Select a customer to view details</p>
            </div>
          </div>
        )}
      </div>

      {/* Add Customer Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-dark-surface w-full max-w-md rounded-2xl p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold dark:text-white">{t.new_customer[language]}</h3>
              <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleAddSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">Full Name</label>
                <input 
                  type="text" 
                  value={newCustomer.name}
                  onChange={e => setNewCustomer({...newCustomer, name: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border dark:text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">Phone Number</label>
                <input 
                  type="tel" 
                  value={newCustomer.phone}
                  onChange={e => setNewCustomer({...newCustomer, phone: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border dark:text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">Email (Optional)</label>
                <input 
                  type="email" 
                  value={newCustomer.email}
                  onChange={e => setNewCustomer({...newCustomer, email: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border dark:text-white"
                />
              </div>
              <button type="submit" className="w-full mt-4 py-3.5 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl shadow-lg shadow-primary-500/20">
                Save Customer
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};