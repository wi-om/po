
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import DashboardLayout from './layouts/DashboardLayout';
import AuthLayout from './layouts/AuthLayout';
import Login from './pages/auth/Login';
import Dashboard from './pages/dashboard/Dashboard';
import PurchaseOrderList from './pages/purchase-orders/PurchaseOrderList';
import PurchaseOrderCreate from './pages/purchase-orders/PurchaseOrderCreate';
import PurchaseOrderDetail from './pages/purchase-orders/PurchaseOrderDetail';
import PendingApprovals from './pages/approvals/PendingApprovals';
import SettingsPage from './pages/admin/Settings';
import Notifications from './pages/Notifications';
import AdminUsers from './pages/admin/Users';
import AdminCompanies from './pages/admin/Companies';
import AdminPurchaserProfiles from './pages/admin/PurchaserProfiles';
import AdminVendors from './pages/admin/Vendors';

import { ToastProvider } from './context/ToastContext';

const App: React.FC = () => {
  return (
    <ToastProvider>
      <AuthProvider>
        <Router>
          <Routes>
            {/* Public Routes */}
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<Login />} />
            </Route>

            {/* Protected Routes */}
            <Route element={<DashboardLayout />}>
              <Route path="/" element={<Dashboard />} />

              <Route path="/purchase-orders" element={<PurchaseOrderList />} />
              <Route path="/purchase-orders/create" element={<PurchaseOrderCreate />} />
              <Route path="/purchase-orders/:id" element={<PurchaseOrderDetail />} />

              <Route path="/approvals/pending" element={<PendingApprovals />} />

              <Route path="/notifications" element={<Notifications />} />

              {/* Admin Routes */}
              <Route path="/admin/users" element={<AdminUsers />} />
              <Route path="/admin/companies" element={<AdminCompanies />} />
              <Route path="/admin/purchaser-profiles" element={<AdminPurchaserProfiles />} />
              <Route path="/admin/vendors" element={<AdminVendors />} />
              <Route path="/admin/settings" element={<SettingsPage />} />
            </Route>

            {/* Catch all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ToastProvider>
  );
};

export default App;
