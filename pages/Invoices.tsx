import React, { useState } from 'react';
import { useGlobal } from '../context/GlobalContext';
import { TRANSLATIONS, PERMISSIONS } from '../constants';
import { Receipt, Search, Eye, Printer, RotateCcw, X, QrCode } from 'lucide-react';
import { Order } from '../types';

// Invoice Details Modal
const InvoiceModal = ({ isOpen, onClose, order, onRefund, language, canRefund, settings }: any) => {
  if (!isOpen || !order) return null;

  const t = TRANSLATIONS;
  const isRefunded = order.status === 'refunded';

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 print:bg-white print:p-0">
      <div className="bg-white dark:bg-dark-surface w-full max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col print:shadow-none print:w-full print:max-w-none print:text-black print:dark:bg-white print:dark:text-black">
        
        {/* Receipt Header (Screen & Print) */}
        <div className="p-4 border-b border-gray-100 dark:border-dark-border flex justify-between items-center print:hidden">
          <h3 className="text-lg font-bold dark:text-white">{t.invoice_details[language]}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
        </div>

        {/* Scrollable Receipt Area */}
        <div className="overflow-y-auto p-8 bg-white text-gray-900 print:p-0">
          <div className="text-center mb-6">
            {/* Logo Placeholder */}
            <div className="w-12 h-12 bg-primary-600 text-white rounded-lg flex items-center justify-center text-xl font-bold mx-auto mb-2 print:text-black print:border-2 print:border-black">
              {settings.storeName.charAt(0)}
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-widest mb-1">{settings.storeName}</h1>
            <p className="text-xs text-gray-500 whitespace-pre-line">{settings.storeAddress}</p>
            <p className="text-xs text-gray-500">{settings.storePhone}</p>
          </div>

          <div className="mb-6 space-y-1 text-sm border-b border-gray-200 pb-4">
             <div className="flex justify-between">
                <span className="text-gray-500">Invoice:</span>
                <span className="font-mono font-bold">{order.invoiceNumber}</span>
             </div>
             <div className="flex justify-between">
                <span className="text-gray-500">Date:</span>
                <span>{new Date(order.timestamp).toLocaleString()}</span>
             </div>
             <div className="flex justify-between">
                <span className="text-gray-500">Status:</span>
                <span className={`font-bold uppercase text-xs ${isRefunded ? 'text-red-600' : 'text-green-600'}`}>
                  {isRefunded ? t.refunded[language] : t.completed[language]}
                </span>
             </div>
             {order.customerId && (
                <div className="flex justify-between">
                   <span className="text-gray-500">Customer:</span>
                   <span>ID: {order.customerId.substr(0,5)}...</span>
                </div>
             )}
          </div>

          <div className="space-y-3 mb-6">
            {order.items.map((item: any) => (
              <div key={item.id} className="flex justify-between items-start text-sm">
                 <div>
                   <div className="font-medium">{item.name[language]}</div>
                   <div className="text-xs text-gray-500">{item.quantity} x {settings.currencySymbol}{item.price.toFixed(2)}</div>
                 </div>
                 <div className="font-bold">{settings.currencySymbol}{(item.quantity * item.price).toFixed(2)}</div>
              </div>
            ))}
          </div>

          <div className="border-t border-dashed border-gray-300 pt-4 space-y-1 mb-6 text-sm">
            <div className="flex justify-between">
              <span>{t.subtotal[language]}</span>
              <span>{settings.currencySymbol}{order.subtotal.toFixed(2)}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-red-600">
                <span>{t.discount[language]}</span>
                <span>-{settings.currencySymbol}{order.discount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>{settings.taxName}</span>
              <span>{settings.currencySymbol}{order.tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xl font-bold border-t border-gray-900 pt-2 mt-2">
              <span>{t.total[language]}</span>
              <span>{settings.currencySymbol}{order.total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xs text-gray-500 pt-1">
              <span>Payment Method</span>
              <span className="uppercase">{order.paymentMethod}</span>
            </div>
          </div>

          {/* QR Code Section for E-Invoicing (Zatca Mock) */}
          <div className="flex justify-center mb-6">
            <div className="border-2 border-gray-900 p-2 rounded-lg">
              <QrCode size={96} className="text-black" />
            </div>
          </div>
          
          <div className="text-center text-xs text-gray-500">
            <p>{settings.invoiceFooter}</p>
          </div>
        </div>

        {/* Footer Actions (Hidden on Print) */}
        <div className="p-4 bg-gray-50 dark:bg-dark-bg border-t border-gray-200 dark:border-dark-border flex gap-3 print:hidden">
          <button 
             onClick={handlePrint}
             className="flex-1 flex items-center justify-center gap-2 bg-gray-800 text-white py-3 rounded-xl hover:bg-gray-900 transition-colors"
          >
            <Printer size={18} />
            {t.print[language]}
          </button>
          
          {!isRefunded && canRefund && (
            <button 
               onClick={() => onRefund(order.id)}
               className="flex-1 flex items-center justify-center gap-2 bg-red-100 text-red-700 py-3 rounded-xl hover:bg-red-200 transition-colors font-medium border border-red-200"
            >
              <RotateCcw size={18} />
              {t.refund[language]}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export const InvoicesPage = () => {
  const { language, orders, refundOrder, hasPermission, settings } = useGlobal();
  const t = TRANSLATIONS;
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filteredOrders = orders.filter(o => 
    o.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (o.customerId && o.customerId.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const canRefund = hasPermission(PERMISSIONS.REFUND_ORDER);

  const handleRefund = (orderId: string) => {
    if (window.confirm("Are you sure you want to refund this order? Inventory will be restocked.")) {
      refundOrder(orderId);
      // Update the local selected order to reflect change immediately if modal is open
      setSelectedOrder(prev => prev ? ({ ...prev, status: 'refunded' }) : null);
    }
  };

  return (
    <div className="h-full flex flex-col gap-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <Receipt className="text-primary-600" />
          {t.invoices[language]}
        </h1>
      </div>

      {/* Main Content */}
      <div className="bg-white dark:bg-dark-surface rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border flex flex-col overflow-hidden h-full min-h-0">
        <div className="p-4 border-b border-gray-100 dark:border-dark-border">
          <div className="relative max-w-md">
            <Search className="absolute top-1/2 start-3 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search Invoice # or Customer ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full ps-10 pe-4 py-3 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
           <table className="w-full text-left">
             <thead className="bg-gray-50 dark:bg-dark-bg text-gray-500 uppercase text-xs font-semibold sticky top-0 z-10">
               <tr>
                 <th className="px-6 py-4">{t.invoice_number[language]}</th>
                 <th className="px-6 py-4">{t.date[language]}</th>
                 <th className="px-6 py-4">{t.customer_list[language]}</th>
                 <th className="px-6 py-4">{t.items[language]}</th>
                 <th className="px-6 py-4">{t.total[language]}</th>
                 <th className="px-6 py-4 text-center">{t.status[language]}</th>
                 <th className="px-6 py-4 text-end">Actions</th>
               </tr>
             </thead>
             <tbody className="divide-y divide-gray-100 dark:divide-dark-border">
               {filteredOrders.length === 0 ? (
                 <tr>
                   <td colSpan={7} className="px-6 py-12 text-center text-gray-400">No invoices found.</td>
                 </tr>
               ) : (
                 filteredOrders.map(order => (
                   <tr key={order.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                     <td className="px-6 py-4 font-mono font-medium text-gray-900 dark:text-white">
                       {order.invoiceNumber}
                     </td>
                     <td className="px-6 py-4 text-gray-500 text-sm">
                       {new Date(order.timestamp).toLocaleString()}
                     </td>
                     <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                       {order.customerId ? `Cust #${order.customerId.substr(0,4)}` : 'Walk-in'}
                     </td>
                     <td className="px-6 py-4 text-sm text-gray-500">
                       {order.items.length} items
                     </td>
                     <td className="px-6 py-4 font-bold text-gray-900 dark:text-white">
                       {settings.currencySymbol}{order.total.toFixed(2)}
                     </td>
                     <td className="px-6 py-4 text-center">
                       <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase ${
                         order.status === 'refunded' 
                         ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' 
                         : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                       }`}>
                         {order.status === 'refunded' ? t.refunded[language] : t.completed[language]}
                       </span>
                     </td>
                     <td className="px-6 py-4">
                       <div className="flex justify-end gap-2">
                         <button 
                           onClick={() => setSelectedOrder(order)}
                           className="flex items-center gap-1 px-3 py-1.5 bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400 rounded-lg text-xs font-bold hover:bg-primary-100 dark:hover:bg-primary-900/40 transition-colors"
                         >
                           <Eye size={14} /> {t.view_details[language]}
                         </button>
                       </div>
                     </td>
                   </tr>
                 ))
               )}
             </tbody>
           </table>
        </div>
      </div>

      <InvoiceModal 
        isOpen={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
        order={selectedOrder}
        onRefund={handleRefund}
        language={language}
        canRefund={canRefund}
        settings={settings}
      />
    </div>
  );
};