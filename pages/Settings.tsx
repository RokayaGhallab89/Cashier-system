import React, { useState } from 'react';
import { useGlobal } from '../context/GlobalContext';
import { TRANSLATIONS } from '../constants';
import { Store, DollarSign, CreditCard, Receipt, Save, Check } from 'lucide-react';
import { StoreSettings } from '../types';

export const SettingsPage = () => {
  const { language, settings, updateSettings } = useGlobal();
  const t = TRANSLATIONS;
  const [activeTab, setActiveTab] = useState<'general' | 'tax' | 'payment' | 'invoice'>('general');
  const [formData, setFormData] = useState<StoreSettings>(settings);
  const [showSaved, setShowSaved] = useState(false);

  const handleSave = () => {
    updateSettings(formData);
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 3000);
  };

  const handleChange = (field: keyof StoreSettings, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const TabButton = ({ id, label, icon: Icon }: any) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all text-start ${
        activeTab === id 
        ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30' 
        : 'text-gray-600 dark:text-gray-400 hover:bg-white dark:hover:bg-gray-800'
      }`}
    >
      <Icon size={20} />
      <span>{label}</span>
    </button>
  );

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          {t.settings[language]}
        </h1>
        <button 
          onClick={handleSave}
          className="flex items-center gap-2 bg-primary-600 text-white px-6 py-2.5 rounded-xl font-medium hover:bg-primary-700 transition-colors shadow-lg shadow-primary-500/30"
        >
          {showSaved ? <Check size={20} /> : <Save size={20} />}
          <span>{showSaved ? t.saved_successfully[language] : t.save_changes[language]}</span>
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar Navigation */}
        <div className="w-full md:w-64 shrink-0">
          <div className="bg-gray-100 dark:bg-dark-surface p-2 rounded-2xl space-y-1 sticky top-6">
            <TabButton id="general" label={t.general_settings[language]} icon={Store} />
            <TabButton id="tax" label={t.tax_currency[language]} icon={DollarSign} />
            <TabButton id="payment" label={t.payment_methods[language]} icon={CreditCard} />
            <TabButton id="invoice" label={t.invoice_customization[language]} icon={Receipt} />
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-white dark:bg-dark-surface rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border p-6 md:p-8">
          
          {/* General Settings */}
          {activeTab === 'general' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white pb-4 border-b border-gray-100 dark:border-dark-border">Store Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">{t.store_name[language]}</label>
                  <input 
                    type="text" 
                    value={formData.storeName}
                    onChange={(e) => handleChange('storeName', e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl focus:ring-2 focus:ring-primary-500 dark:text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Phone Number</label>
                  <input 
                    type="tel" 
                    value={formData.storePhone}
                    onChange={(e) => handleChange('storePhone', e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl focus:ring-2 focus:ring-primary-500 dark:text-white"
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">{t.store_address[language]}</label>
                  <input 
                    type="text" 
                    value={formData.storeAddress}
                    onChange={(e) => handleChange('storeAddress', e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl focus:ring-2 focus:ring-primary-500 dark:text-white"
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Email Address</label>
                  <input 
                    type="email" 
                    value={formData.storeEmail}
                    onChange={(e) => handleChange('storeEmail', e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl focus:ring-2 focus:ring-primary-500 dark:text-white"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Tax & Currency */}
          {activeTab === 'tax' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white pb-4 border-b border-gray-100 dark:border-dark-border">Tax & Currency</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Tax Name</label>
                  <input 
                    type="text" 
                    value={formData.taxName}
                    onChange={(e) => handleChange('taxName', e.target.value)}
                    placeholder="e.g. VAT"
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl focus:ring-2 focus:ring-primary-500 dark:text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Tax Rate (%)</label>
                  <input 
                    type="number" 
                    value={formData.taxRate * 100}
                    onChange={(e) => handleChange('taxRate', parseFloat(e.target.value) / 100)}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl focus:ring-2 focus:ring-primary-500 dark:text-white"
                  />
                  <p className="text-xs text-gray-500">Enter as percentage (e.g., 15 for 15%)</p>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Currency Code</label>
                  <input 
                    type="text" 
                    value={formData.currency}
                    onChange={(e) => handleChange('currency', e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl focus:ring-2 focus:ring-primary-500 dark:text-white uppercase"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Currency Symbol</label>
                  <input 
                    type="text" 
                    value={formData.currencySymbol}
                    onChange={(e) => handleChange('currencySymbol', e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl focus:ring-2 focus:ring-primary-500 dark:text-white"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Payment Methods */}
          {activeTab === 'payment' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white pb-4 border-b border-gray-100 dark:border-dark-border">Accepted Payment Methods</h2>
              <div className="space-y-4">
                <label className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                  <input 
                    type="checkbox" 
                    checked={formData.enableCash}
                    onChange={(e) => handleChange('enableCash', e.target.checked)}
                    className="w-5 h-5 rounded text-primary-600 focus:ring-primary-500"
                  />
                  <span className="font-medium text-gray-900 dark:text-white">Cash Payment</span>
                </label>
                <label className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                  <input 
                    type="checkbox" 
                    checked={formData.enableCard}
                    onChange={(e) => handleChange('enableCard', e.target.checked)}
                    className="w-5 h-5 rounded text-primary-600 focus:ring-primary-500"
                  />
                  <span className="font-medium text-gray-900 dark:text-white">Card Payment</span>
                </label>
                <label className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                  <input 
                    type="checkbox" 
                    checked={formData.enableQR}
                    onChange={(e) => handleChange('enableQR', e.target.checked)}
                    className="w-5 h-5 rounded text-primary-600 focus:ring-primary-500"
                  />
                  <span className="font-medium text-gray-900 dark:text-white">QR Code / Mobile Pay</span>
                </label>
              </div>
            </div>
          )}

          {/* Invoice Customization */}
          {activeTab === 'invoice' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white pb-4 border-b border-gray-100 dark:border-dark-border">Invoice Styling</h2>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Receipt Header Text</label>
                  <textarea 
                    value={formData.invoiceHeader}
                    onChange={(e) => handleChange('invoiceHeader', e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl focus:ring-2 focus:ring-primary-500 dark:text-white h-24"
                  />
                  <p className="text-xs text-gray-500">This text appears at the top of the receipt.</p>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Receipt Footer Text</label>
                  <textarea 
                    value={formData.invoiceFooter}
                    onChange={(e) => handleChange('invoiceFooter', e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl focus:ring-2 focus:ring-primary-500 dark:text-white h-24"
                  />
                  <p className="text-xs text-gray-500">This text appears at the bottom (e.g., return policy).</p>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};