import React, { useState, useEffect } from 'react';
import { TRANSLATIONS, PERMISSIONS, MOCK_CATEGORIES } from '../constants';
import { useGlobal } from '../context/GlobalContext';
import { Edit, Trash2, Plus, Filter, AlertTriangle, CheckCircle, XCircle, Search, X, Image as ImageIcon, Save } from 'lucide-react';
import { LoadingSkeleton, EmptyState, ConfirmModal } from '../components/Common';
import { Product } from '../types';

// Product Form Modal
const ProductModal = ({ isOpen, onClose, product, onSave, language }: any) => {
  const [formData, setFormData] = useState<Partial<Product>>({
    name: { en: '', ar: '' },
    price: 0,
    cost: 0,
    category: '1',
    stock: 0,
    sku: '',
    barcode: '',
    image: 'https://picsum.photos/200/200'
  });

  useEffect(() => {
    if (isOpen) {
      if (product) {
        setFormData(product);
      } else {
        // Reset form for new product
        setFormData({
            name: { en: '', ar: '' },
            price: 0,
            cost: 0,
            category: '1',
            stock: 0,
            sku: `SKU-${Math.floor(Math.random() * 10000)}`,
            barcode: Math.floor(Math.random() * 100000000).toString(),
            image: `https://picsum.photos/200/200?random=${Math.floor(Math.random() * 100)}`
        });
      }
    }
  }, [isOpen, product]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
       <div className="bg-white dark:bg-dark-surface w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
          {/* Modal Header */}
          <div className="p-6 border-b border-gray-100 dark:border-dark-border flex justify-between items-center bg-gray-50 dark:bg-dark-bg">
             <h2 className="text-xl font-bold text-gray-900 dark:text-white">
               {product ? 'Edit Product' : 'Add New Product'}
             </h2>
             <button onClick={onClose} className="p-2 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-full text-gray-500 transition-colors">
               <X size={20} />
             </button>
          </div>

          {/* Modal Body */}
          <div className="flex-1 overflow-y-auto p-6">
             <form id="productForm" onSubmit={handleSubmit} className="space-y-6">
                
                {/* Image Preview & URL */}
                <div className="flex items-center gap-6">
                   <div className="w-24 h-24 rounded-xl overflow-hidden bg-gray-100 border border-gray-200 dark:border-dark-border flex-shrink-0">
                      <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                   </div>
                   <div className="flex-1">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Image URL</label>
                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                          <input 
                            type="text" 
                            value={formData.image}
                            onChange={e => setFormData({...formData, image: e.target.value})}
                            className="w-full pl-10 pr-4 py-2 rounded-xl bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border focus:ring-2 focus:ring-primary-500 dark:text-white"
                          />
                        </div>
                        <button type="button" onClick={() => setFormData({...formData, image: `https://picsum.photos/200/200?random=${Math.floor(Math.random() * 1000)}`})} className="px-3 py-2 bg-gray-100 dark:bg-gray-800 rounded-xl text-xs font-bold hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                          Random
                        </button>
                      </div>
                   </div>
                </div>

                {/* Names */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Product Name (English)</label>
                      <input 
                        type="text" 
                        required
                        value={formData.name?.en}
                        onChange={e => setFormData({...formData, name: { ...formData.name!, en: e.target.value }})}
                        className="w-full px-4 py-2 rounded-xl bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border focus:ring-2 focus:ring-primary-500 dark:text-white"
                        placeholder="e.g. Latte"
                      />
                   </div>
                   <div dir="rtl">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">اسم المنتج (عربي)</label>
                      <input 
                        type="text" 
                        required
                        value={formData.name?.ar}
                        onChange={e => setFormData({...formData, name: { ...formData.name!, ar: e.target.value }})}
                        className="w-full px-4 py-2 rounded-xl bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border focus:ring-2 focus:ring-primary-500 dark:text-white"
                        placeholder="مثال: لاتيه"
                      />
                   </div>
                </div>

                {/* Pricing */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                   <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Price</label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                        <input 
                          type="number" 
                          required
                          min="0"
                          step="0.01"
                          value={formData.price}
                          onChange={e => setFormData({...formData, price: parseFloat(e.target.value)})}
                          className="w-full pl-8 pr-4 py-2 rounded-xl bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border focus:ring-2 focus:ring-primary-500 dark:text-white"
                        />
                      </div>
                   </div>
                   <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Cost</label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                        <input 
                          type="number" 
                          required
                          min="0"
                          step="0.01"
                          value={formData.cost}
                          onChange={e => setFormData({...formData, cost: parseFloat(e.target.value)})}
                          className="w-full pl-8 pr-4 py-2 rounded-xl bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border focus:ring-2 focus:ring-primary-500 dark:text-white"
                        />
                      </div>
                   </div>
                   <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Margin</label>
                      <div className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-xl text-gray-600 dark:text-gray-400 font-mono text-sm flex items-center h-[42px]">
                         {formData.price && formData.cost ? ((1 - formData.cost / formData.price) * 100).toFixed(1) : 0}%
                      </div>
                   </div>
                </div>

                {/* Inventory & Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category</label>
                      <select
                        value={formData.category}
                        onChange={e => setFormData({...formData, category: e.target.value})}
                        className="w-full px-4 py-2 rounded-xl bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border focus:ring-2 focus:ring-primary-500 dark:text-white"
                      >
                         {MOCK_CATEGORIES.map(cat => (
                           <option key={cat.id} value={cat.id}>{cat.name[language]}</option>
                         ))}
                      </select>
                   </div>
                   <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Stock Quantity</label>
                      <input 
                        type="number" 
                        required
                        value={formData.stock}
                        onChange={e => setFormData({...formData, stock: parseInt(e.target.value)})}
                        className="w-full px-4 py-2 rounded-xl bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border focus:ring-2 focus:ring-primary-500 dark:text-white"
                      />
                   </div>
                   <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">SKU</label>
                      <input 
                        type="text" 
                        required
                        value={formData.sku}
                        onChange={e => setFormData({...formData, sku: e.target.value})}
                        className="w-full px-4 py-2 rounded-xl bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border focus:ring-2 focus:ring-primary-500 dark:text-white"
                      />
                   </div>
                   <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Barcode</label>
                      <input 
                        type="text" 
                        value={formData.barcode}
                        onChange={e => setFormData({...formData, barcode: e.target.value})}
                        className="w-full px-4 py-2 rounded-xl bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border focus:ring-2 focus:ring-primary-500 dark:text-white"
                      />
                   </div>
                </div>
             </form>
          </div>

          {/* Modal Footer */}
          <div className="p-4 border-t border-gray-100 dark:border-dark-border bg-gray-50 dark:bg-dark-bg flex justify-end gap-3">
             <button 
               onClick={onClose}
               className="px-6 py-2.5 rounded-xl text-gray-600 dark:text-gray-300 font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
             >
               Cancel
             </button>
             <button 
               form="productForm"
               type="submit"
               className="px-6 py-2.5 rounded-xl bg-primary-600 text-white font-bold hover:bg-primary-700 transition-colors shadow-lg shadow-primary-500/20 flex items-center gap-2"
             >
               <Save size={18} />
               Save Product
             </button>
          </div>
       </div>
    </div>
  );
};

export const ProductsPage = () => {
  const { language, products, hasPermission, addProduct, updateProduct, deleteProduct } = useGlobal();
  const t = TRANSLATIONS;
  const [filterType, setFilterType] = useState<'all' | 'low' | 'out'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  
  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name[language].toLowerCase().includes(searchQuery.toLowerCase()) || p.sku.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (filterType === 'low') return matchesSearch && p.stock <= 10 && p.stock > 0;
    if (filterType === 'out') return matchesSearch && p.stock === 0;
    return matchesSearch;
  });

  const canManage = hasPermission(PERMISSIONS.MANAGE_PRODUCTS);

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (product: Product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleSaveProduct = (formData: any) => {
    if (editingProduct) {
      updateProduct({ ...formData, id: editingProduct.id });
    } else {
      addProduct({ ...formData, id: Math.random().toString(36).substr(2, 9) });
    }
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    if (deleteId) {
      deleteProduct(deleteId);
      setDeleteId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t.products[language]}</h1>
        {canManage && (
          <button 
            onClick={handleOpenAdd}
            className="flex items-center gap-2 bg-primary-600 text-white px-5 py-2.5 rounded-xl font-medium hover:bg-primary-700 transition-colors shadow-lg shadow-primary-500/30"
          >
            <Plus size={20} />
            <span>Add Product</span>
          </button>
        )}
      </div>

      <div className="bg-white dark:bg-dark-surface rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-100 dark:border-dark-border flex flex-col sm:flex-row gap-3">
           <div className="flex gap-2">
             <button 
                onClick={() => setFilterType('all')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${filterType === 'all' ? 'bg-primary-600 text-white border-primary-600' : 'bg-gray-50 dark:bg-dark-bg text-gray-600 dark:text-gray-300 border-gray-200 dark:border-dark-border'}`}
             >
               All
             </button>
             <button 
                onClick={() => setFilterType('low')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${filterType === 'low' ? 'bg-orange-500 text-white border-orange-500' : 'bg-gray-50 dark:bg-dark-bg text-gray-600 dark:text-gray-300 border-gray-200 dark:border-dark-border'}`}
             >
               <AlertTriangle size={14} /> Low Stock
             </button>
             <button 
                onClick={() => setFilterType('out')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${filterType === 'out' ? 'bg-red-500 text-white border-red-500' : 'bg-gray-50 dark:bg-dark-bg text-gray-600 dark:text-gray-300 border-gray-200 dark:border-dark-border'}`}
             >
               <XCircle size={14} /> Out of Stock
             </button>
           </div>
           
           <div className="flex-1 flex gap-2">
             <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search SKU or Name..." 
                className="flex-1 px-4 py-2 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white"
             />
           </div>
        </div>

        {/* Table Content */}
        {isLoading ? (
          <div className="p-6">
            <LoadingSkeleton count={5} height="h-16" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            {filteredProducts.length > 0 ? (
              <table className="w-full text-left animate-in fade-in slide-in-from-bottom-2">
                <thead className="bg-gray-50 dark:bg-dark-bg text-gray-500 uppercase text-xs font-semibold">
                  <tr>
                    <th className="px-6 py-4">Product</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Price</th>
                    <th className="px-6 py-4">Stock Status</th>
                    <th className="px-6 py-4">SKU</th>
                    {canManage && <th className="px-6 py-4 text-end">Actions</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-dark-border">
                  {filteredProducts.map(product => {
                    let stockStatus = { color: 'bg-green-100 text-green-700', icon: CheckCircle, text: 'In Stock' };
                    if (product.stock === 0) stockStatus = { color: 'bg-red-100 text-red-700', icon: XCircle, text: 'Out of Stock' };
                    else if (product.stock <= 10) stockStatus = { color: 'bg-orange-100 text-orange-700', icon: AlertTriangle, text: 'Low Stock' };

                    return (
                      <tr key={product.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <img src={product.image} className="w-10 h-10 rounded-lg object-cover bg-gray-100" alt="" />
                            <span className="font-medium text-gray-900 dark:text-white">{product.name[language]}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                          <span className="px-2 py-1 bg-gray-100 dark:bg-dark-bg rounded text-xs font-medium">
                            Category {product.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-gray-900 dark:text-white font-medium">${product.price.toFixed(2)}</td>
                        <td className="px-6 py-4">
                          <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${stockStatus.color}`}>
                             <stockStatus.icon size={12} />
                             <span>{product.stock} units ({stockStatus.text})</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-500 font-mono text-sm">{product.sku}</td>
                        {canManage && (
                          <td className="px-6 py-4">
                            <div className="flex items-center justify-end gap-2">
                              <button 
                                onClick={() => handleOpenEdit(product)}
                                className="p-2 text-gray-500 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"
                              >
                                <Edit size={18} />
                              </button>
                              <button 
                                onClick={() => setDeleteId(product.id)}
                                className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                              >
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </td>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            ) : (
              <div className="p-8">
                <EmptyState 
                  icon={Search} 
                  title="No Products Found" 
                  description="No products match your current filters." 
                  action={canManage ? {
                    label: "Add New Product",
                    onClick: handleOpenAdd
                  } : undefined}
                />
              </div>
            )}
          </div>
        )}
      </div>

      <ConfirmModal 
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Delete Product"
        message="Are you sure you want to delete this product? This action cannot be undone."
        confirmText="Delete"
        isDestructive
      />

      <ProductModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        product={editingProduct}
        onSave={handleSaveProduct}
        language={language}
      />
    </div>
  );
};