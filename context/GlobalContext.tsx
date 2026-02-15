import React, { createContext, useContext, useState, useEffect, ReactNode, useMemo } from 'react';
import { Language, Theme, User, CartItem, Product, Order, Shift, Customer, UserRole, StoreSettings, Toast } from '../types';
import { MOCK_PRODUCTS, MOCK_CUSTOMERS, ROLE_PERMISSIONS } from '../constants';

const DEFAULT_SETTINGS: StoreSettings = {
  storeName: 'OmniPOS',
  storeAddress: '123 Business Avenue, Tech City',
  storePhone: '+1 234 567 890',
  storeEmail: 'contact@omnipos.com',
  taxName: 'VAT',
  taxRate: 0.15,
  currency: 'USD',
  currencySymbol: '$',
  enableCash: true,
  enableCard: true,
  enableQR: true,
  invoiceHeader: 'Welcome to OmniPOS',
  invoiceFooter: 'Thank you for your business! Returns within 30 days.',
};

interface GlobalContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: Theme;
  toggleTheme: () => void;
  user: User | null;
  login: (role?: UserRole) => void;
  logout: () => void;
  hasPermission: (permission: string) => boolean;
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, delta: number) => void;
  clearCart: () => void;
  cartTotals: { subtotal: number; discount: number; tax: number; total: number };
  setOrderDiscount: (amount: number) => void;
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  closeSidebarMobile: () => void;
  // Shift Management
  activeShift: Shift | null;
  shiftHistory: Shift[];
  openShift: (startCash: number) => void;
  closeShift: (endCash: number) => void;
  addCashMovement: (type: 'in' | 'out', amount: number, reason: string) => void;
  processTransaction: (amount: number, method: 'cash' | 'card' | 'qr') => void;
  // Customers & CRM
  customers: Customer[];
  selectedCustomer: Customer | null;
  orders: Order[];
  selectCustomer: (customer: Customer | null) => void;
  addCustomer: (customer: Customer) => void;
  // Invoices
  refundOrder: (orderId: string) => void;
  // Settings
  settings: StoreSettings;
  updateSettings: (newSettings: StoreSettings) => void;
  // Toasts
  toasts: Toast[];
  addToast: (message: string, type?: Toast['type']) => void;
  removeToast: (id: string) => void;
}

const GlobalContext = createContext<GlobalContextType | undefined>(undefined);

export const GlobalProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');
  const [theme, setTheme] = useState<Theme>('light');
  const [user, setUser] = useState<User | null>(null);
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [discount, setDiscount] = useState(0);
  
  // Responsive Sidebar Initialization (Default false for SSR safety)
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    // Client-side only check
    if (typeof window !== 'undefined') {
       setSidebarOpen(window.innerWidth > 768);
    }
  }, []);

  const [settings, setSettings] = useState<StoreSettings>(DEFAULT_SETTINGS);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Shift State
  const [activeShift, setActiveShift] = useState<Shift | null>(null);
  const [shiftHistory, setShiftHistory] = useState<Shift[]>([]);

  // Customer & Order State
  const [customers, setCustomers] = useState<Customer[]>(MOCK_CUSTOMERS);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);

  // Initialize theme and language
  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const login = (role: UserRole = 'admin') => {
    const mockUsers: Record<UserRole, User> = {
      admin: { id: '1', name: 'Admin User', role: 'admin', avatar: 'https://i.pravatar.cc/150?u=admin' },
      manager: { id: '2', name: 'Store Manager', role: 'manager', avatar: 'https://i.pravatar.cc/150?u=manager' },
      cashier: { id: '3', name: 'Cashier John', role: 'cashier', avatar: 'https://i.pravatar.cc/150?u=cashier' },
    };
    setUser(mockUsers[role]);
    addToast(`Welcome back, ${mockUsers[role].name}!`, 'success');
  };

  const logout = () => {
    setUser(null);
    addToast('Logged out successfully', 'info');
  };

  const hasPermission = (permission: string): boolean => {
    if (!user) return false;
    return ROLE_PERMISSIONS[user.role]?.includes(permission) || false;
  };

  const addToast = (message: string, type: Toast['type'] = 'info') => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const updateSettings = (newSettings: StoreSettings) => {
    setSettings(newSettings);
    addToast('Settings updated successfully', 'success');
  };

  // --- Product Management ---
  const addProduct = (product: Product) => {
    setProducts(prev => [...prev, product]);
    addToast('Product added successfully', 'success');
  };

  const updateProduct = (product: Product) => {
    setProducts(prev => prev.map(p => p.id === product.id ? product : p));
    addToast('Product updated successfully', 'success');
  };

  const deleteProduct = (productId: string) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
    addToast('Product deleted successfully', 'success');
  };

  const addToCart = (product: Product) => {
    const productInStock = products.find(p => p.id === product.id);
    if (!productInStock || productInStock.stock <= 0) {
      addToast('Product is out of stock', 'error');
      return;
    }

    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      const currentQty = existing ? existing.quantity : 0;
      if (currentQty >= productInStock.stock) {
        addToast('No more stock available', 'warning');
        return prev;
      }

      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId) {
        const productInStock = products.find(p => p.id === productId);
        const maxStock = productInStock ? productInStock.stock : item.stock;
        const newQty = item.quantity + delta;
        
        if (newQty > maxStock) {
          addToast('Max stock reached', 'warning');
          return item;
        }
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  const clearCart = () => {
    setCart([]);
    setDiscount(0);
  };

  const setOrderDiscount = (amount: number) => {
    setDiscount(amount);
  }

  const toggleSidebar = () => setSidebarOpen(prev => !prev);
  const closeSidebarMobile = () => {
    if (window.innerWidth < 768) setSidebarOpen(false);
  }

  const cartTotals = useMemo(() => {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const appliedDiscount = Math.min(discount, subtotal);
    const taxableAmount = subtotal - appliedDiscount;
    const tax = taxableAmount * settings.taxRate; // Use dynamic tax rate from settings
    const total = taxableAmount + tax;
    
    return { subtotal, discount: appliedDiscount, tax, total };
  }, [cart, discount, settings.taxRate]);

  // --- Shift Logic ---

  const openShift = (startCash: number) => {
    const newShift: Shift = {
      id: Math.random().toString(36).substr(2, 9),
      cashierId: user?.id || '1',
      startTime: new Date().toISOString(),
      startCash,
      expectedCash: startCash,
      cashSales: 0,
      cardSales: 0,
      cashMovements: [],
      status: 'open',
    };
    setActiveShift(newShift);
    addToast('Shift opened successfully', 'success');
  };

  const closeShift = (endCash: number) => {
    if (!activeShift) return;
    const closedShift: Shift = {
      ...activeShift,
      endTime: new Date().toISOString(),
      endCash,
      status: 'closed',
    };
    setShiftHistory(prev => [closedShift, ...prev]);
    setActiveShift(null);
    addToast('Shift closed successfully', 'info');
  };

  const addCashMovement = (type: 'in' | 'out', amount: number, reason: string) => {
    if (!activeShift) return;
    
    const movement = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      amount,
      reason,
      timestamp: new Date().toISOString(),
    };

    setActiveShift(prev => {
      if (!prev) return null;
      const change = type === 'in' ? amount : -amount;
      return {
        ...prev,
        cashMovements: [...prev.cashMovements, movement],
        expectedCash: prev.expectedCash + change,
      };
    });
    addToast(`Cash ${type} recorded`, 'success');
  };

  // --- Customer Logic ---
  const selectCustomer = (customer: Customer | null) => {
    setSelectedCustomer(customer);
    if (customer) addToast(`Customer ${customer.name} selected`, 'info');
  };

  const addCustomer = (customer: Customer) => {
    setCustomers(prev => [...prev, customer]);
    addToast('New customer added', 'success');
  };

  const processTransaction = (amount: number, method: 'cash' | 'card' | 'qr') => {
    if (!activeShift) return;
    
    const now = new Date().toISOString();
    const invoiceNum = `INV-${(orders.length + 1001).toString()}`;

    // 1. Create Order Record
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9),
      invoiceNumber: invoiceNum,
      status: 'completed',
      customerId: selectedCustomer?.id,
      items: [...cart],
      subtotal: cartTotals.subtotal,
      discount: cartTotals.discount,
      tax: cartTotals.tax,
      total: amount,
      paymentMethod: method,
      timestamp: now,
      cashierId: user?.id || '1'
    };
    setOrders(prev => [newOrder, ...prev]);

    // 2. Update Customer Stats (if selected)
    if (selectedCustomer) {
      setCustomers(prev => prev.map(c => {
        if (c.id === selectedCustomer.id) {
          return {
            ...c,
            totalSpent: c.totalSpent + amount,
            visits: c.visits + 1,
            lastVisit: now,
            loyaltyPoints: c.loyaltyPoints + Math.floor(amount), // 1 point per dollar
          };
        }
        return c;
      }));
      // Reset selection
      setSelectedCustomer(null);
    }

    // 3. Update Shift Financials
    setActiveShift(prev => {
      if (!prev) return null;
      const isCash = method === 'cash';
      return {
        ...prev,
        cashSales: prev.cashSales + (isCash ? amount : 0),
        cardSales: prev.cardSales + (!isCash ? amount : 0),
        expectedCash: prev.expectedCash + (isCash ? amount : 0),
      };
    });

    // 4. Update Product Inventory
    setProducts(currentProducts => {
      return currentProducts.map(product => {
        const cartItem = cart.find(c => c.id === product.id);
        if (cartItem) {
          return { ...product, stock: Math.max(0, product.stock - cartItem.quantity) };
        }
        return product;
      });
    });
    
    // 5. Clear Cart
    clearCart();
    addToast('Payment successful!', 'success');
  };

  // --- Refund Logic ---
  const refundOrder = (orderId: string) => {
    const order = orders.find(o => o.id === orderId);
    if (!order || order.status === 'refunded') return;

    // 1. Mark Order as Refunded
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: 'refunded' } : o));

    // 2. Restock Inventory
    setProducts(currentProducts => {
      return currentProducts.map(product => {
        const orderedItem = order.items.find(i => i.id === product.id);
        if (orderedItem) {
          return { ...product, stock: product.stock + orderedItem.quantity };
        }
        return product;
      });
    });

    // 3. Deduct from Customer Stats if applicable
    if (order.customerId) {
       setCustomers(prev => prev.map(c => {
        if (c.id === order.customerId) {
          return {
            ...c,
            totalSpent: Math.max(0, c.totalSpent - order.total),
            loyaltyPoints: Math.max(0, c.loyaltyPoints - Math.floor(order.total)),
          };
        }
        return c;
      }));
    }

    // 4. Adjust Active Shift
    if (activeShift) {
       addCashMovement('out', order.total, `Refund for ${order.invoiceNumber}`);
    }

    addToast(`Order ${order.invoiceNumber} refunded`, 'success');
  };

  return (
    <GlobalContext.Provider value={{
      language, setLanguage,
      theme, toggleTheme,
      user, login, logout,
      hasPermission,
      products,
      addProduct, updateProduct, deleteProduct,
      cart, addToCart, removeFromCart, updateQuantity, clearCart,
      cartTotals, setOrderDiscount,
      sidebarOpen, toggleSidebar, closeSidebarMobile,
      activeShift, shiftHistory, openShift, closeShift, addCashMovement, processTransaction,
      // Customer exports
      customers, selectedCustomer, orders, selectCustomer, addCustomer,
      // Invoices
      refundOrder,
      // Settings
      settings, updateSettings,
      // Toasts
      toasts, addToast, removeToast
    }}>
      {children}
    </GlobalContext.Provider>
  );
};

export const useGlobal = () => {
  const context = useContext(GlobalContext);
  if (!context) throw new Error("useGlobal must be used within GlobalProvider");
  return context;
};