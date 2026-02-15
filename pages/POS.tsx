import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useGlobal } from '../context/GlobalContext';
import { MOCK_CATEGORIES, TRANSLATIONS } from '../constants';
import { Search, Plus, Minus, Trash2, CreditCard, Banknote, QrCode, Receipt, ShoppingCart, Tag, Printer, X, Check, ScanLine, AlertCircle, Ban, User, UserPlus, Keyboard } from 'lucide-react';
import { Product, Customer } from '../types';
import { Link } from 'react-router-dom';
import { EmptyState, ConfirmModal } from '../components/Common';

// Payment Modal Component
const PaymentModal = ({ isOpen, onClose, onComplete, total, language, settings }: any) => {
  const [method, setMethod] = useState<'cash' | 'card' | 'qr'>('cash');
  const [tendered, setTendered] = useState<string>('');
  
  const change = Math.max(0, parseFloat(tendered || '0') - total);
  const isValid = method !== 'cash' || parseFloat(tendered || '0') >= total;

  useEffect(() => {
    if (isOpen) {
      setTendered('');
      // Default to first available method
      if (!settings.enableCash) {
          if (settings.enableCard) setMethod('card');
          else if (settings.enableQR) setMethod('qr');
      } else {
          setMethod('cash');
      }
    }
  }, [isOpen, settings]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-dark-surface w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row h-[600px] md:h-auto animate-in zoom-in-95 duration-200">
        
        {/* Left: Summary */}
        <div className="w-full md:w-1/3 bg-primary-50 dark:bg-dark-bg p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-gray-100 dark:border-dark-border">
          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Total Amount</h3>
            <div className="text-4xl font-bold text-primary-600 dark:text-primary-500">{settings.currencySymbol}{total.toFixed(2)}</div>
          </div>
          <div className="space-y-4">
             <div className="bg-white dark:bg-dark-surface p-4 rounded-xl border border-gray-100 dark:border-dark-border">
               <span className="text-xs text-gray-400 block mb-1">Order #</span>
               <span className="font-mono font-medium text-gray-700 dark:text-gray-300">ORD-{Math.floor(Math.random()*10000)}</span>
             </div>
             {method === 'cash' && (
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-xl border border-green-100 dark:border-green-800/30">
                  <span className="text-xs text-green-600 dark:text-green-400 block mb-1">Change Due</span>
                  <span className="text-2xl font-bold text-green-700 dark:text-green-300">{settings.currencySymbol}{change.toFixed(2)}</span>
                </div>
             )}
          </div>
        </div>

        {/* Right: Actions */}
        <div className="w-full md:w-2/3 p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">Payment Method</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full text-gray-500">
              <X size={20} />
            </button>
          </div>

          {/* Payment Methods Tabs */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {settings.enableCash && (
              <button
                onClick={() => setMethod('cash')}
                className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                  method === 'cash' 
                  ? 'border-primary-600 bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400' 
                  : 'border-gray-100 dark:border-dark-border text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                <Banknote size={24} className="mb-2" />
                <span className="font-medium text-sm">Cash</span>
              </button>
            )}
            {settings.enableCard && (
              <button
                onClick={() => setMethod('card')}
                className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                  method === 'card' 
                  ? 'border-primary-600 bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400' 
                  : 'border-gray-100 dark:border-dark-border text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                <CreditCard size={24} className="mb-2" />
                <span className="font-medium text-sm">Card</span>
              </button>
            )}
            {settings.enableQR && (
              <button
                onClick={() => setMethod('qr')}
                className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                  method === 'qr' 
                  ? 'border-primary-600 bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400' 
                  : 'border-gray-100 dark:border-dark-border text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                <QrCode size={24} className="mb-2" />
                <span className="font-medium text-sm">QR Pay</span>
              </button>
            )}
          </div>

          <div className="flex-1 overflow-y-auto">
            {method === 'cash' && (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Cash Received</label>
                 <div className="relative">
                   <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">{settings.currencySymbol}</span>
                   <input 
                      type="number" 
                      value={tendered}
                      onChange={(e) => setTendered(e.target.value)}
                      className="w-full pl-10 pr-4 py-4 text-2xl font-bold rounded-xl bg-gray-50 dark:bg-dark-bg border-2 border-gray-200 dark:border-dark-border focus:border-primary-500 focus:ring-0 outline-none dark:text-white"
                      placeholder="0.00"
                      autoFocus
                   />
                 </div>
                 <div className="grid grid-cols-4 gap-2">
                   {[5, 10, 20, 50, 100].map(amount => (
                     <button 
                       key={amount}
                       onClick={() => setTendered(amount.toString())}
                       className="py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 font-medium"
                     >
                       {settings.currencySymbol}{amount}
                     </button>
                   ))}
                   <button 
                      onClick={() => setTendered(total.toFixed(2))}
                      className="py-2 rounded-lg bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300 hover:bg-primary-200 font-medium col-span-2" 
                    >
                      Exact
                   </button>
                 </div>
              </div>
            )}

            {method === 'card' && (
               <div className="h-full flex flex-col items-center justify-center text-center p-4 animate-in fade-in zoom-in duration-300">
                 <div className="w-20 h-20 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center text-blue-500 mb-4 animate-pulse">
                   <CreditCard size={40} />
                 </div>
                 <p className="text-gray-600 dark:text-gray-300 font-medium">Please tap or insert card on terminal</p>
               </div>
            )}

            {method === 'qr' && (
               <div className="h-full flex flex-col items-center justify-center text-center p-4 animate-in fade-in zoom-in duration-300">
                 <div className="bg-white p-4 rounded-xl border-2 border-gray-900 mb-4">
                   <QrCode size={120} className="text-gray-900" />
                 </div>
                 <p className="text-gray-600 dark:text-gray-300 font-medium">Scan code to pay</p>
               </div>
            )}
          </div>

          <button 
            disabled={!isValid}
            onClick={() => onComplete(method, parseFloat(tendered || '0'), change)}
            className="w-full mt-6 py-4 bg-primary-600 text-white rounded-xl font-bold text-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary-500/30 flex justify-center items-center gap-2 transition-all active:scale-[0.98]"
          >
            <span>Confirm Payment</span>
            <Check size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

// Receipt Modal Component
const ReceiptModal = ({ isOpen, onClose, cart, totals, paymentDetails, settings }: any) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto print:bg-white print:p-0">
      <div className="bg-white w-full max-w-sm rounded-lg shadow-2xl overflow-hidden flex flex-col print:shadow-none print:w-full print:max-w-none animate-in zoom-in-95 duration-200">
        
        {/* Receipt Content */}
        <div className="p-8 pb-4 bg-white text-gray-900 font-mono text-sm">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold uppercase tracking-widest mb-2 text-black">{settings.storeName}</h1>
            <p className="text-gray-500 whitespace-pre-line">{settings.storeAddress}</p>
            <p className="text-gray-500">{settings.storePhone}</p>
            {settings.invoiceHeader && <p className="mt-2 text-xs text-gray-600 italic">{settings.invoiceHeader}</p>}
            <div className="my-4 border-t border-b border-dashed border-gray-300 py-2 flex justify-between">
               <span>Date: {new Date().toLocaleDateString()}</span>
               <span>Time: {new Date().toLocaleTimeString()}</span>
            </div>
          </div>

          <div className="space-y-3 mb-6">
            {cart.map((item: any) => (
              <div key={item.id} className="flex justify-between items-start">
                 <div>
                   <div className="font-bold">{item.name.en}</div>
                   <div className="text-xs text-gray-500">{item.quantity} x {settings.currencySymbol}{item.price.toFixed(2)}</div>
                 </div>
                 <div className="font-bold">{settings.currencySymbol}{(item.quantity * item.price).toFixed(2)}</div>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-900 pt-4 space-y-2 mb-6">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{settings.currencySymbol}{totals.subtotal.toFixed(2)}</span>
            </div>
            {totals.discount > 0 && (
              <div className="flex justify-between text-red-600">
                <span>Discount</span>
                <span>-{settings.currencySymbol}{totals.discount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>{settings.taxName} ({(settings.taxRate * 100).toFixed(0)}%)</span>
              <span>{settings.currencySymbol}{totals.tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xl font-bold border-t border-gray-900 pt-2 mt-2">
              <span>TOTAL</span>
              <span>{settings.currencySymbol}{totals.total.toFixed(2)}</span>
            </div>
          </div>

          <div className="mb-6 space-y-1">
             <div className="flex justify-between uppercase">
               <span>Payment:</span>
               <span className="font-bold">{paymentDetails.method}</span>
             </div>
             {paymentDetails.method === 'cash' && (
               <>
                 <div className="flex justify-between">
                   <span>Tendered:</span>
                   <span>{settings.currencySymbol}{paymentDetails.tendered.toFixed(2)}</span>
                 </div>
                 <div className="flex justify-between">
                   <span>Change:</span>
                   <span>{settings.currencySymbol}{paymentDetails.change.toFixed(2)}</span>
                 </div>
               </>
             )}
          </div>

          <div className="text-center space-y-4">
             <div className="flex justify-center">
                {/* Mock Barcode */}
                <div className="h-12 w-48 bg-gray-900 opacity-80" style={{ maskImage: 'repeating-linear-gradient(90deg, black, black 2px, transparent 2px, transparent 4px)' }}></div>
             </div>
             <p className="font-bold">{settings.invoiceFooter}</p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="bg-gray-50 p-4 border-t border-gray-200 flex gap-3 print:hidden">
           <button onClick={handlePrint} className="flex-1 flex items-center justify-center gap-2 bg-gray-800 text-white py-3 rounded-lg hover:bg-gray-900">
             <Printer size={18} />
             Print
           </button>
           <button onClick={onClose} className="flex-1 flex items-center justify-center gap-2 bg-primary-600 text-white py-3 rounded-lg hover:bg-primary-700">
             <Plus size={18} />
             New Order
           </button>
        </div>
      </div>
    </div>
  );
};

const CustomerSearchModal = ({ isOpen, onClose, onSelect, customers, language }: any) => {
  const [query, setQuery] = useState('');
  
  const filtered = customers.filter((c: Customer) => 
    c.name.toLowerCase().includes(query.toLowerCase()) || 
    c.phone.includes(query)
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-dark-surface w-full max-w-md rounded-2xl p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold dark:text-white">Select Customer</h3>
          <button onClick={onClose}><X size={20} className="text-gray-400" /></button>
        </div>
        <div className="relative mb-4">
          <Search className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search name or phone..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-lg dark:text-white"
            autoFocus
          />
        </div>
        <div className="max-h-60 overflow-y-auto space-y-2">
          {filtered.map((customer: Customer) => (
            <div 
              key={customer.id} 
              onClick={() => { onSelect(customer); onClose(); }}
              className="flex justify-between items-center p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer border border-transparent hover:border-primary-100"
            >
              <div>
                <p className="font-bold text-gray-900 dark:text-white">{customer.name}</p>
                <p className="text-xs text-gray-500">{customer.phone}</p>
              </div>
              <div className="text-xs font-bold bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full">
                {customer.loyaltyPoints} pts
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <p className="text-center text-gray-400 text-sm py-4">No customers found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export const POSPage = () => {
  const { language, cart, addToCart, removeFromCart, updateQuantity, clearCart, cartTotals, setOrderDiscount, activeShift, processTransaction, products, customers, selectCustomer, selectedCustomer, settings, addToast } = useGlobal();
  const t = TRANSLATIONS;
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  
  // Modal States
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [isDiscountOpen, setIsDiscountOpen] = useState(false);
  const [isCustomerSearchOpen, setIsCustomerSearchOpen] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [discountInput, setDiscountInput] = useState('');
  const [paymentDetails, setPaymentDetails] = useState<any>(null);

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // F2: Search
      if (e.key === 'F2') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      // F9: Checkout
      if (e.key === 'F9') {
        e.preventDefault();
        if (cart.length > 0 && !isPaymentOpen) setIsPaymentOpen(true);
      }
      // Esc: Cancel / Clear
      if (e.key === 'Escape') {
        if (isPaymentOpen) setIsPaymentOpen(false);
        else if (isCustomerSearchOpen) setIsCustomerSearchOpen(false);
        else if (cart.length > 0) setShowClearConfirm(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [cart, isPaymentOpen, isCustomerSearchOpen]);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesSearch = product.name[language].toLowerCase().includes(searchQuery.toLowerCase()) || 
                            product.sku.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery, language, products]);

  const handleApplyDiscount = () => {
    const val = parseFloat(discountInput);
    if (!isNaN(val) && val >= 0) {
      setOrderDiscount(val);
      setIsDiscountOpen(false);
      setDiscountInput('');
      addToast(`Discount of ${settings.currencySymbol}${val} applied`, 'success');
    }
  };

  const handlePaymentComplete = (method: string, tendered: number, change: number) => {
    processTransaction(cartTotals.total, method as any);
    setPaymentDetails({ method, tendered, change });
    setIsPaymentOpen(false);
    setIsReceiptOpen(true);
  };

  const handleNewOrder = () => {
    setIsReceiptOpen(false);
    clearCart();
    setPaymentDetails(null);
  };
  
  if (!activeShift) {
    return (
      <EmptyState 
        icon={AlertCircle}
        title="Shift Required"
        description="You must open a shift before making any sales."
        action={{
          label: "Go to Shift Management",
          onClick: () => window.location.hash = '#/shifts'
        }}
      />
    );
  }

  return (
    <div className="flex flex-col lg:flex-row h-full lg:h-[calc(100vh-8rem)] gap-6">
      {/* Left Side: Products */}
      <div className="flex-1 flex flex-col min-w-0 bg-white dark:bg-dark-surface rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border overflow-hidden h-[500px] lg:h-auto">
        {/* Search & Categories */}
        <div className="p-4 border-b border-gray-100 dark:border-dark-border space-y-4">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute top-1/2 start-3 -translate-y-1/2 text-gray-400" size={20} />
              <input
                ref={searchInputRef}
                type="text"
                placeholder={`${t.search_placeholder[language]} (F2)`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full ps-10 pe-4 py-3 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white"
              />
            </div>
            <button className="px-4 bg-gray-100 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700">
              <ScanLine size={20} />
            </button>
          </div>
          
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                selectedCategory === 'all' 
                ? 'bg-primary-600 text-white' 
                : 'bg-gray-100 dark:bg-dark-bg text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {t.all_categories[language]}
            </button>
            {MOCK_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === cat.id
                  ? 'bg-primary-600 text-white' 
                  : 'bg-gray-100 dark:bg-dark-bg text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {cat.name[language]}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1 overflow-y-auto p-4 bg-gray-50/50 dark:bg-dark-bg/50">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredProducts.map(product => {
                const isOutOfStock = product.stock <= 0;
                return (
                <div 
                  key={product.id} 
                  onClick={() => !isOutOfStock && addToCart(product)}
                  className={`group relative bg-white dark:bg-dark-surface border border-gray-200 dark:border-dark-border rounded-2xl p-3 transition-all ${isOutOfStock ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer hover:shadow-lg hover:border-primary-400 dark:hover:border-primary-500 hover:-translate-y-1'}`}
                >
                  <div className="aspect-square mb-3 overflow-hidden rounded-xl bg-gray-100 relative">
                    <img src={product.image} alt={product.name[language]} className={`w-full h-full object-cover transition-transform duration-300 ${!isOutOfStock && 'group-hover:scale-105'}`} />
                    {isOutOfStock && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1">
                          <Ban size={12} /> OUT OF STOCK
                        </span>
                      </div>
                    )}
                  </div>
                  <h3 className="font-bold text-gray-800 dark:text-gray-100 text-sm truncate">{product.name[language]}</h3>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-primary-600 font-extrabold text-base">{settings.currencySymbol}{product.price.toFixed(2)}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${product.stock <= 0 ? 'bg-gray-200 text-gray-600' : product.stock < 10 ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'}`}>
                      {product.stock} left
                    </span>
                  </div>
                </div>
              )})}
            </div>
          ) : (
            <EmptyState 
              icon={Search} 
              title="No Products Found" 
              description="Try adjusting your search or category filter." 
            />
          )}
        </div>
      </div>

      {/* Right Side: Cart */}
      <div className="w-full lg:w-96 flex flex-col bg-white dark:bg-dark-surface rounded-2xl shadow-xl border border-gray-100 dark:border-dark-border lg:h-full z-10 shrink-0">
        
        {/* Customer Widget */}
        <div className="p-3 border-b border-gray-100 dark:border-dark-border bg-gray-50/30 dark:bg-dark-bg/30">
          {selectedCustomer ? (
            <div className="flex justify-between items-center bg-white dark:bg-dark-surface p-3 rounded-xl border border-primary-100 dark:border-primary-900/30 shadow-sm animate-in fade-in slide-in-from-top-2">
               <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 text-white flex items-center justify-center font-bold">
                    {selectedCustomer.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900 dark:text-white truncate max-w-[120px]">{selectedCustomer.name}</p>
                    <p className="text-xs text-yellow-600 dark:text-yellow-400 font-medium">{selectedCustomer.loyaltyPoints} Points</p>
                  </div>
               </div>
               <button onClick={() => selectCustomer(null)} className="p-1.5 hover:bg-red-50 text-gray-400 hover:text-red-500 rounded-lg transition-colors">
                 <X size={16} />
               </button>
            </div>
          ) : (
            <button 
              onClick={() => setIsCustomerSearchOpen(true)}
              className="w-full py-3 flex items-center justify-center gap-2 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl text-gray-500 hover:border-primary-500 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/10 transition-all"
            >
              <UserPlus size={18} />
              <span className="font-medium text-sm">Add Customer</span>
            </button>
          )}
        </div>

        <div className="p-5 border-b border-gray-100 dark:border-dark-border flex justify-between items-center bg-gray-50/50 dark:bg-dark-bg/50">
          <h2 className="font-bold text-lg text-gray-800 dark:text-white flex items-center gap-2">
            <ShoppingCart size={20} className="text-primary-600" />
            Current Order
          </h2>
          <button 
            onClick={() => cart.length > 0 && setShowClearConfirm(true)}
            disabled={cart.length === 0}
            className="text-xs font-medium text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 disabled:opacity-50"
          >
            <Trash2 size={14} /> Clear
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[200px] lg:min-h-0">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4 opacity-50 py-8 lg:py-0">
              <Receipt size={64} strokeWidth={1} />
              <p className="font-medium">{t.cart_empty[language]}</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex gap-3 items-center bg-gray-50 dark:bg-dark-bg p-3 rounded-xl border border-transparent hover:border-gray-200 dark:hover:border-dark-border transition-all animate-in slide-in-from-right-4">
                 <img src={item.image} className="w-12 h-12 rounded-lg object-cover bg-white shadow-sm" alt="" />
                 <div className="flex-1 min-w-0">
                   <h4 className="font-bold text-gray-800 dark:text-gray-100 text-sm truncate">{item.name[language]}</h4>
                   <p className="text-xs text-gray-500 font-medium">{settings.currencySymbol}{item.price.toFixed(2)}</p>
                 </div>
                 <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 bg-white dark:bg-dark-surface rounded-lg border border-gray-200 dark:border-dark-border p-0.5 shadow-sm">
                      <button onClick={(e) => { e.stopPropagation(); updateQuantity(item.id, -1)}} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md text-gray-600 dark:text-gray-300">
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center text-sm font-bold dark:text-white">{item.quantity}</span>
                      <button onClick={(e) => { e.stopPropagation(); updateQuantity(item.id, 1)}} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md text-gray-600 dark:text-gray-300">
                        <Plus size={14} />
                      </button>
                    </div>
                 </div>
              </div>
            ))
          )}
        </div>

        {/* Totals Section */}
        <div className="p-5 bg-white dark:bg-dark-surface border-t border-gray-100 dark:border-dark-border rounded-b-2xl shadow-[0_-5px_15px_rgba(0,0,0,0.02)] relative">
          
          {/* Keyboard Hint */}
          <div className="absolute top-0 right-5 -translate-y-1/2 bg-gray-100 dark:bg-gray-800 text-[10px] text-gray-500 px-2 py-0.5 rounded-full border border-gray-200 dark:border-gray-700 flex items-center gap-1 hidden lg:flex">
             <Keyboard size={10} /> F9 to Pay
          </div>

          <div className="space-y-3 text-sm mb-6">
            <div className="flex justify-between text-gray-600 dark:text-gray-400">
              <span>{t.subtotal[language]}</span>
              <span className="font-medium">{settings.currencySymbol}{cartTotals.subtotal.toFixed(2)}</span>
            </div>
            
            <div className="flex justify-between text-gray-600 dark:text-gray-400 items-center">
              <span className="flex items-center gap-2">
                {t.discount[language]}
                <button 
                  onClick={() => setIsDiscountOpen(!isDiscountOpen)}
                  className="p-1 rounded bg-gray-100 dark:bg-dark-bg hover:bg-gray-200 dark:hover:bg-gray-700 text-primary-600 transition-colors"
                >
                  <Tag size={12} />
                </button>
              </span>
              <span className="font-medium text-red-500">-{settings.currencySymbol}{cartTotals.discount.toFixed(2)}</span>
            </div>

            {/* Discount Input Popover */}
            {isDiscountOpen && (
              <div className="flex gap-2 animate-in fade-in slide-in-from-top-1">
                <input 
                  type="number" 
                  placeholder="Amount"
                  value={discountInput}
                  onChange={(e) => setDiscountInput(e.target.value)}
                  className="flex-1 px-3 py-1.5 text-sm rounded-lg bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border focus:ring-2 focus:ring-primary-500 outline-none"
                  autoFocus
                />
                <button 
                  onClick={handleApplyDiscount}
                  className="px-3 py-1.5 bg-primary-600 text-white rounded-lg text-xs font-bold"
                >
                  Apply
                </button>
              </div>
            )}

            <div className="flex justify-between text-gray-600 dark:text-gray-400">
              <span>{settings.taxName} ({(settings.taxRate * 100).toFixed(0)}%)</span>
              <span className="font-medium">{settings.currencySymbol}{cartTotals.tax.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-2xl font-extrabold text-gray-900 dark:text-white pt-4 border-t border-dashed border-gray-200 dark:border-dark-border">
              <span>{t.total[language]}</span>
              <span className="text-primary-600">{settings.currencySymbol}{cartTotals.total.toFixed(2)}</span>
            </div>
          </div>

          <button 
            onClick={() => setIsPaymentOpen(true)}
            disabled={cart.length === 0}
            className={`w-full py-4 rounded-xl font-bold text-white text-lg shadow-xl shadow-primary-500/30 flex justify-center items-center gap-2 transition-all active:scale-[0.98] hover:-translate-y-1 ${
              cart.length === 0 ? 'bg-gray-300 dark:bg-gray-800 cursor-not-allowed shadow-none' : 'bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600'
            }`}
          >
            <span>{t.checkout[language]}</span>
          </button>
        </div>
      </div>

      {/* Modals */}
      <PaymentModal 
        isOpen={isPaymentOpen} 
        onClose={() => setIsPaymentOpen(false)} 
        onComplete={handlePaymentComplete}
        total={cartTotals.total}
        language={language}
        settings={settings}
      />
      
      <ReceiptModal 
        isOpen={isReceiptOpen}
        onClose={handleNewOrder}
        cart={cart}
        totals={cartTotals}
        paymentDetails={paymentDetails}
        settings={settings}
      />

      <CustomerSearchModal 
        isOpen={isCustomerSearchOpen}
        onClose={() => setIsCustomerSearchOpen(false)}
        onSelect={selectCustomer}
        customers={customers}
        language={language}
      />

      <ConfirmModal 
        isOpen={showClearConfirm}
        onClose={() => setShowClearConfirm(false)}
        onConfirm={clearCart}
        title="Clear Cart"
        message="Are you sure you want to remove all items from the cart?"
        confirmText="Clear All"
        isDestructive
      />
    </div>
  );
};