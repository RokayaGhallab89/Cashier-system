import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { GlobalProvider, useGlobal } from './context/GlobalContext';
import { Layout } from './components/Layout';
import { LoginPage } from './pages/Login';
import { POSPage } from './pages/POS';
import { DashboardPage } from './pages/Dashboard';
import { ProductsPage } from './pages/Products';
import { ShiftManagementPage } from './pages/ShiftManagement';
import { ReportsPage } from './pages/Reports';
import { CustomersPage } from './pages/Customers';
import { InvoicesPage } from './pages/Invoices';
import { SettingsPage } from './pages/Settings';
import { PERMISSIONS } from './constants';

const ProtectedRoute = ({ children, permission }: { children: React.ReactNode, permission?: string }) => {
  const { user, hasPermission } = useGlobal();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (permission && !hasPermission(permission)) {
    // If user is cashier trying to access dashboard, redirect to POS
    if (user.role === 'cashier') {
        return <Navigate to="/pos" replace />;
    }
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

const AppContent = () => {
  const { user } = useGlobal();

  if (!user) {
    return <LoginPage />;
  }

  return (
    <Layout>
      <Routes>
        <Route 
          path="/" 
          element={
            <ProtectedRoute permission={PERMISSIONS.VIEW_DASHBOARD}>
              <DashboardPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/pos" 
          element={
            <ProtectedRoute permission={PERMISSIONS.POS_ACCESS}>
              <POSPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/invoices" 
          element={
            <ProtectedRoute permission={PERMISSIONS.VIEW_INVOICES}>
              <InvoicesPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/products" 
          element={
            <ProtectedRoute permission={PERMISSIONS.MANAGE_PRODUCTS}>
              <ProductsPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/customers" 
          element={
            <ProtectedRoute permission={PERMISSIONS.MANAGE_CUSTOMERS}>
              <CustomersPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/shifts" 
          element={
            <ProtectedRoute>
              <ShiftManagementPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/reports" 
          element={
            <ProtectedRoute permission={PERMISSIONS.VIEW_REPORTS}>
              <ReportsPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/settings" 
          element={
            <ProtectedRoute permission={PERMISSIONS.MANAGE_SETTINGS}>
               <SettingsPage />
            </ProtectedRoute>
          } 
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
};

export default function App() {
  return (
    <GlobalProvider>
      <HashRouter>
        <AppContent />
      </HashRouter>
    </GlobalProvider>
  );
}