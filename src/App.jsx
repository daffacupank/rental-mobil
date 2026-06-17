import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Toaster } from 'react-hot-toast';

import PublicLayout from './layouts/PublicLayout';
import LandingPage from './pages/public/LandingPage';
import LoginPage from './pages/public/LoginPage';
import RegisterPage from './pages/public/RegisterPage';

import DashboardLayout from './layouts/DashboardLayout';
import CustomerDashboard from './pages/customer/CustomerDashboard';
import MyBookings from './pages/customer/MyBookings';
import ProfilePage from './pages/customer/ProfilePage';

import AdminDashboard from './pages/admin/AdminDashboard';
import ManageCars from './pages/admin/ManageCars';
import ManageBookings from './pages/admin/ManageBookings';
import ManageCustomers from './pages/admin/ManageCustomers';
import AdminReports from './pages/admin/AdminReports';

import OwnerDashboard from './pages/owner/OwnerDashboard';
import ManageAdmins from './pages/owner/ManageAdmins';
import Settings from './pages/owner/Settings';

// Simple protect route component for now
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();
  
  if (loading) return <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center"><div className="loader" /></div>;
  if (!user) return <Navigate to="/login" replace />;
  
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<LandingPage />} />
      </Route>
      
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      
      {/* Dashboard Routes */}
      <Route element={<DashboardLayout />}>
        {/* Customer Routes */}
        <Route path="/dashboard" element={
          <ProtectedRoute allowedRoles={['CUSTOMER']}>
            <CustomerDashboard />
          </ProtectedRoute>
        } />
        <Route path="/dashboard/bookings" element={
          <ProtectedRoute allowedRoles={['CUSTOMER']}>
            <MyBookings />
          </ProtectedRoute>
        } />
        <Route path="/dashboard/profile" element={
          <ProtectedRoute allowedRoles={['CUSTOMER']}>
            <ProfilePage />
          </ProtectedRoute>
        } />
        
        {/* Admin Routes */}
        <Route path="/admin" element={
          <ProtectedRoute allowedRoles={['ADMIN', 'OWNER']}>
            <AdminDashboard />
          </ProtectedRoute>
        } />
        <Route path="/admin/cars" element={
          <ProtectedRoute allowedRoles={['ADMIN', 'OWNER']}>
            <ManageCars />
          </ProtectedRoute>
        } />
        <Route path="/admin/bookings" element={
          <ProtectedRoute allowedRoles={['ADMIN', 'OWNER']}>
            <ManageBookings />
          </ProtectedRoute>
        } />
        <Route path="/admin/customers" element={
          <ProtectedRoute allowedRoles={['ADMIN', 'OWNER']}>
            <ManageCustomers />
          </ProtectedRoute>
        } />
        <Route path="/admin/reports" element={
          <ProtectedRoute allowedRoles={['ADMIN', 'OWNER']}>
            <AdminReports />
          </ProtectedRoute>
        } />
        
        {/* Owner Routes */}
        <Route path="/owner" element={
          <ProtectedRoute allowedRoles={['OWNER']}>
            <OwnerDashboard />
          </ProtectedRoute>
        } />
        <Route path="/owner/admins" element={
          <ProtectedRoute allowedRoles={['OWNER']}>
            <ManageAdmins />
          </ProtectedRoute>
        } />
        <Route path="/owner/settings" element={
          <ProtectedRoute allowedRoles={['OWNER']}>
            <Settings />
          </ProtectedRoute>
        } />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Toaster position="top-right" toastOptions={{
          style: { background: '#1a1a1a', color: '#fff', border: '1px solid #333' }
        }} />
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;
