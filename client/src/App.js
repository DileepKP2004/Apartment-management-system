import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';

import Login from './components/Login';
import AdminDashboard from './components/dashboards/AdminDashboard';
import TenantDashboard from './components/dashboards/TenantDashboard';
import ManagerDashboard from './components/dashboards/ManagerDashboard';
import SecurityDashboard from './components/dashboards/SecurityDashboard';

// ProtectedRoute Component
function ProtectedRoute({ children, allowedRoles }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" />;
  }

  return children;
}

// AppRoutes Component
function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      {/* Login route */}
      <Route
        path="/login"
        element={!user ? <Login /> : <Navigate to="/dashboard" />}
      />

      {/* Dashboard route with role-based component rendering */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <>
              {user?.role === 'admin' && <AdminDashboard />}
              {user?.role === 'tenant' && <TenantDashboard />}
              {user?.role === 'manager' && <ManagerDashboard />}
              {(user?.role === 'security' || user?.role === 'maintenance') && (
                <SecurityDashboard />
              )}
            </>
          </ProtectedRoute>
        }
      />

      {/* Explicit routes per role */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/tenant"
        element={
          <ProtectedRoute allowedRoles={['tenant']}>
            <TenantDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/staff"
        element={
          <ProtectedRoute allowedRoles={['manager', 'security', 'maintenance']}>
            {/* You could conditionally show either Manager or Security dashboards */}
            <>
              {user?.role === 'manager' && <ManagerDashboard />}
              {(user?.role === 'security' || user?.role === 'maintenance') && (
                <SecurityDashboard />
              )}
            </>
          </ProtectedRoute>
        }
      />

      {/* Unauthorized Access Page */}
      <Route path="/unauthorized" element={<div>Unauthorized Access</div>} />

      {/* Redirect root to dashboard */}
      <Route path="/" element={<Navigate to="/dashboard" />} />
    </Routes>
  );
}

// Main App Component
function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <AppRoutes />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
