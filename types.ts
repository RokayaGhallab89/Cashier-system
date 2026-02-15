export type Language = 'en' | 'ar';
export type Theme = 'light' | 'dark';

export type UserRole = 'admin' | 'manager' | 'cashier';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatar: string;
}

export interface StoreSettings {
  storeName: string;
  storeAddress: string;
  storePhone: string;
  storeEmail: string;
  taxName: string; // e.g., VAT
  taxRate: number; // e.g., 0.15
  currency: string; // e.g., USD, SAR
  currencySymbol: string; // e.g., $, ﷼
  enableCash: boolean;
  enableCard: boolean;
  enableQR: boolean;
  invoiceHeader: string;
  invoiceFooter: string;
  logo?: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  totalSpent: number;
  visits: number;
  lastVisit?: string;
  loyaltyPoints: number;
}

export interface Category {
  id: string;
  name: { en: string; ar: string };
  icon: string;
}

export interface Product {
  id: string;
  name: { en: string; ar: string };
  price: number;
  cost: number; // Added for profit calculation
  category: string;
  stock: number;
  sku: string;
  barcode: string;
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  invoiceNumber: string; // Format: INV-0001
  status: 'completed' | 'refunded';
  customerId?: string; // Linked customer
  items: CartItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  paymentMethod: 'cash' | 'card' | 'qr';
  timestamp: string;
  cashierId: string;
}

export interface CashMovement {
  id: string;
  type: 'in' | 'out';
  amount: number;
  reason: string;
  timestamp: string;
}

export interface Shift {
  id: string;
  cashierId: string;
  startTime: string;
  endTime?: string;
  startCash: number;
  endCash?: number; // Actual cash counted at closing
  expectedCash: number; // Calculated: Start + Cash Sales + Cash In - Cash Out
  cashSales: number;
  cardSales: number; // For reporting
  cashMovements: CashMovement[];
  status: 'open' | 'closed';
}

export interface DailySales {
  date: string;
  amount: number;
}

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
}

export interface TranslationDictionary {
  [key: string]: {
    en: string;
    ar: string;
  };
}