import { Category, Product, TranslationDictionary, DailySales, Customer, UserRole } from './types';

export const PERMISSIONS = {
  VIEW_DASHBOARD: 'view_dashboard',
  MANAGE_PRODUCTS: 'manage_products', // Add/Edit/Delete
  VIEW_REPORTS: 'view_reports',
  MANAGE_SETTINGS: 'manage_settings',
  REFUND_ORDER: 'refund_order',
  MANAGE_CUSTOMERS: 'manage_customers',
  POS_ACCESS: 'pos_access',
  VIEW_INVOICES: 'view_invoices',
  MANAGE_SHIFTS: 'manage_shifts' // View history of others
};

export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  admin: Object.values(PERMISSIONS),
  manager: [
    PERMISSIONS.VIEW_DASHBOARD,
    PERMISSIONS.MANAGE_PRODUCTS,
    PERMISSIONS.VIEW_REPORTS,
    PERMISSIONS.REFUND_ORDER,
    PERMISSIONS.MANAGE_CUSTOMERS,
    PERMISSIONS.POS_ACCESS,
    PERMISSIONS.VIEW_INVOICES,
    PERMISSIONS.MANAGE_SHIFTS
  ],
  cashier: [
    PERMISSIONS.POS_ACCESS,
    PERMISSIONS.MANAGE_CUSTOMERS,
    PERMISSIONS.VIEW_INVOICES,
    // Cashier cannot manage products, view reports, or refund orders
  ]
};

export const TRANSLATIONS: TranslationDictionary = {
  dashboard: { en: 'Dashboard', ar: 'لوحة التحكم' },
  pos: { en: 'POS', ar: 'نقطة البيع' },
  products: { en: 'Products', ar: 'المنتجات' },
  inventory: { en: 'Inventory', ar: 'المخزون' },
  reports: { en: 'Reports', ar: 'التقارير' },
  shifts: { en: 'Shift Management', ar: 'إدارة الورديات' },
  customers: { en: 'Customers', ar: 'العملاء' },
  invoices: { en: 'Invoices', ar: 'الفواتير' },
  settings: { en: 'Settings', ar: 'الإعدادات' },
  logout: { en: 'Logout', ar: 'تسجيل خروج' },
  search_placeholder: { en: 'Search products...', ar: 'بحث عن منتجات...' },
  all_categories: { en: 'All', ar: 'الكل' },
  cart_empty: { en: 'Cart is empty', ar: 'السلة فارغة' },
  subtotal: { en: 'Subtotal', ar: 'المجموع الفرعي' },
  tax: { en: 'Tax', ar: 'الضريبة' },
  discount: { en: 'Discount', ar: 'خصم' },
  total: { en: 'Total', ar: 'الإجمالي' },
  checkout: { en: 'Checkout', ar: 'دفع' },
  payment_cash: { en: 'Cash', ar: 'نقدي' },
  payment_card: { en: 'Card', ar: 'بطاقة' },
  payment_qr: { en: 'QR Code', ar: 'رمز QR' },
  confirm_payment: { en: 'Confirm Payment', ar: 'تأكيد الدفع' },
  stock_low: { en: 'Low Stock', ar: 'مخزون منخفض' },
  instock: { en: 'In Stock', ar: 'متوفر' },
  shift_open: { en: 'Open Shift', ar: 'فتح وردية' },
  shift_close: { en: 'Close Shift', ar: 'إغلاق وردية' },
  start_cash: { en: 'Starting Cash', ar: 'نقد البداية' },
  expected_cash: { en: 'Expected Cash', ar: 'النقد المتوقع' },
  actual_cash: { en: 'Actual Cash', ar: 'النقد الفعلي' },
  variance: { en: 'Variance', ar: 'الفارق' },
  cash_in: { en: 'Cash In', ar: 'إيداع نقدي' },
  cash_out: { en: 'Cash Out', ar: 'سحب نقدي' },
  reason: { en: 'Reason', ar: 'السبب' },
  amount: { en: 'Amount', ar: 'المبلغ' },
  welcome: { en: 'Welcome back', ar: 'مرحباً بعودتك' },
  daily_sales: { en: 'Daily Sales', ar: 'المبيعات اليومية' },
  top_products: { en: 'Top Products', ar: 'الأكثر مبيعاً' },
  revenue: { en: 'Revenue', ar: 'الإيرادات' },
  orders: { en: 'Orders', ar: 'الطلبات' },
  login_title: { en: 'Sign in to OmniPOS', ar: 'تسجيل الدخول' },
  email: { en: 'Email Address', ar: 'البريد الإلكتروني' },
  password: { en: 'Password', ar: 'كلمة المرور' },
  login_btn: { en: 'Sign In', ar: 'دخول' },
  no_active_shift: { en: 'No Active Shift', ar: 'لا توجد وردية مفتوحة' },
  active_shift: { en: 'Active Shift', ar: 'الوردية الحالية' },
  // Reports
  gross_profit: { en: 'Gross Profit', ar: 'إجمالي الربح' },
  net_profit: { en: 'Net Profit', ar: 'صافي الربح' },
  total_cost: { en: 'Total Cost', ar: 'إجمالي التكلفة' },
  tax_collected: { en: 'Tax Collected', ar: 'الضريبة المحصلة' },
  sales_trend: { en: 'Sales Trend', ar: 'اتجاه المبيعات' },
  export_csv: { en: 'Export CSV', ar: 'تصدير CSV' },
  date_range: { en: 'Date Range', ar: 'النطاق الزمني' },
  cashier_performance: { en: 'Cashier Performance', ar: 'أداء الكاشير' },
  transactions: { en: 'Transactions', ar: 'المعاملات' },
  avg_order_value: { en: 'Avg. Order Value', ar: 'متوسط قيمة الطلب' },
  profit_margin: { en: 'Margin', ar: 'الهامش' },
  // Customers
  customer_list: { en: 'Customer List', ar: 'قائمة العملاء' },
  add_customer: { en: 'Add Customer', ar: 'إضافة عميل' },
  phone: { en: 'Phone', ar: 'الهاتف' },
  loyalty_points: { en: 'Loyalty Points', ar: 'نقاط الولاء' },
  total_spent: { en: 'Total Spent', ar: 'إجمالي الإنفاق' },
  visits: { en: 'Visits', ar: 'الزيارات' },
  last_visit: { en: 'Last Visit', ar: 'آخر زيارة' },
  select_customer: { en: 'Select Customer', ar: 'اختر عميل' },
  new_customer: { en: 'New Customer', ar: 'عميل جديد' },
  purchase_history: { en: 'Purchase History', ar: 'سجل المشتريات' },
  // Invoices
  invoice_number: { en: 'Invoice #', ar: 'رقم الفاتورة' },
  date: { en: 'Date', ar: 'التاريخ' },
  status: { en: 'Status', ar: 'الحالة' },
  view_details: { en: 'View Details', ar: 'عرض التفاصيل' },
  refund: { en: 'Refund', ar: 'استرجاع' },
  print: { en: 'Print', ar: 'طباعة' },
  completed: { en: 'Completed', ar: 'مكتملة' },
  refunded: { en: 'Refunded', ar: 'مرتجع' },
  items: { en: 'Items', ar: 'الأصناف' },
  invoice_details: { en: 'Invoice Details', ar: 'تفاصيل الفاتورة' },
  // Roles
  role_admin: { en: 'Admin', ar: 'مدير النظام' },
  role_manager: { en: 'Manager', ar: 'مدير' },
  role_cashier: { en: 'Cashier', ar: 'كاشير' },
  login_as: { en: 'Login as:', ar: 'دخول بصلاحية:' },
  // Settings
  general_settings: { en: 'General', ar: 'عام' },
  tax_currency: { en: 'Tax & Currency', ar: 'الضريبة والعملة' },
  payment_methods: { en: 'Payment Methods', ar: 'طرق الدفع' },
  invoice_customization: { en: 'Invoice Style', ar: 'تخصيص الفاتورة' },
  store_name: { en: 'Store Name', ar: 'اسم المتجر' },
  store_address: { en: 'Address', ar: 'العنوان' },
  save_changes: { en: 'Save Changes', ar: 'حفظ التغييرات' },
  saved_successfully: { en: 'Settings saved successfully!', ar: 'تم حفظ الإعدادات بنجاح!' },
};

export const MOCK_CATEGORIES: Category[] = [
  { id: '1', name: { en: 'Coffee', ar: 'قهوة' }, icon: 'Coffee' },
  { id: '2', name: { en: 'Bakery', ar: 'مخبوزات' }, icon: 'Croissant' },
  { id: '3', name: { en: 'Drinks', ar: 'مشروبات' }, icon: 'CupSoda' },
  { id: '4', name: { en: 'Snacks', ar: 'وجبات خفيفة' }, icon: 'Cookie' },
];

export const MOCK_PRODUCTS: Product[] = [
  { id: '1', name: { en: 'Espresso', ar: 'إسبريسو' }, price: 3.50, cost: 0.80, category: '1', stock: 150, sku: 'COF-001', barcode: '123456789', image: 'https://picsum.photos/200/200?random=1' },
  { id: '2', name: { en: 'Cappuccino', ar: 'كابتشينو' }, price: 4.50, cost: 1.20, category: '1', stock: 80, sku: 'COF-002', barcode: '123456780', image: 'https://picsum.photos/200/200?random=2' },
  { id: '3', name: { en: 'Latte', ar: 'لاتيه' }, price: 4.75, cost: 1.30, category: '1', stock: 90, sku: 'COF-003', barcode: '123456781', image: 'https://picsum.photos/200/200?random=3' },
  { id: '4', name: { en: 'Croissant', ar: 'كرواسون' }, price: 2.50, cost: 0.50, category: '2', stock: 20, sku: 'BAK-001', barcode: '123456782', image: 'https://picsum.photos/200/200?random=4' },
  { id: '5', name: { en: 'Muffin', ar: 'مافن' }, price: 3.00, cost: 0.60, category: '2', stock: 15, sku: 'BAK-002', barcode: '123456783', image: 'https://picsum.photos/200/200?random=5' },
  { id: '6', name: { en: 'Iced Tea', ar: 'شاي مثلج' }, price: 3.25, cost: 0.40, category: '3', stock: 200, sku: 'DRK-001', barcode: '123456784', image: 'https://picsum.photos/200/200?random=6' },
  { id: '7', name: { en: 'Orange Juice', ar: 'عصير برتقال' }, price: 5.00, cost: 1.50, category: '3', stock: 45, sku: 'DRK-002', barcode: '123456785', image: 'https://picsum.photos/200/200?random=7' },
  { id: '8', name: { en: 'Chocolate Chip Cookie', ar: 'كوكيز رقائق الشوكولاتة' }, price: 1.50, cost: 0.30, category: '4', stock: 10, sku: 'SNK-001', barcode: '123456786', image: 'https://picsum.photos/200/200?random=8' },
];

export const MOCK_CUSTOMERS: Customer[] = [
  { id: '1', name: 'John Doe', phone: '0501234567', email: 'john@example.com', totalSpent: 1250.50, visits: 15, loyaltyPoints: 125, lastVisit: '2023-10-25T14:30:00Z' },
  { id: '2', name: 'Sarah Smith', phone: '0559876543', email: 'sarah@example.com', totalSpent: 450.00, visits: 5, loyaltyPoints: 45, lastVisit: '2023-10-20T10:15:00Z' },
  { id: '3', name: 'Ali Hassan', phone: '0543210987', totalSpent: 3200.75, visits: 42, loyaltyPoints: 320, lastVisit: '2023-10-27T09:00:00Z' },
];

export const MOCK_SALES_DATA: DailySales[] = [
  { date: 'Mon', amount: 1200 },
  { date: 'Tue', amount: 1450 },
  { date: 'Wed', amount: 1100 },
  { date: 'Thu', amount: 1800 },
  { date: 'Fri', amount: 2400 },
  { date: 'Sat', amount: 2100 },
  { date: 'Sun', amount: 1600 },
];