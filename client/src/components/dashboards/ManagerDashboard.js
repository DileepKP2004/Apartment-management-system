import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Layout from '../common/Layout';
import { useAuth } from '../../contexts/AuthContext';
import FlatManagement from '../admin/FlatManagement';
import TenantManagement from '../admin/TenantManagement';
import VisitorManagement from '../admin/VisitorManagement';
import TransactionManagement from '../admin/TransactionManagement';
import ParkingManagement from '../admin/ParkingManagement';
import { Home, Users, UserCheck } from 'lucide-react';

const ManagerDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const [flats, tenants, visitors] = await Promise.all([
        axios.get('/api/flats'),
        axios.get('/api/tenants'),
        axios.get('/api/visitors')
      ]);

      setStats({
        totalFlats: flats.data.length,
        occupiedFlats: flats.data.filter(f => f.status === 'occupied').length,
        totalTenants: tenants.data.length,
        todayVisitors: visitors.data.filter(v => 
          new Date(v.visit_date).toDateString() === new Date().toDateString()
        ).length
      });
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderDashboard = () => (
    <div>
      <div className="stats-grid">
        <div className="stat-card">
          <Home size={32} style={{ marginBottom: '1rem' }} />
          <h3>{stats.totalFlats || 0}</h3>
          <p>Total Flats</p>
        </div>
        <div className="stat-card">
          <Home size={32} style={{ marginBottom: '1rem' }} />
          <h3>{stats.occupiedFlats || 0}</h3>
          <p>Occupied Flats</p>
        </div>
        <div className="stat-card">
          <Users size={32} style={{ marginBottom: '1rem' }} />
          <h3>{stats.totalTenants || 0}</h3>
          <p>Total Tenants</p>
        </div>
        <div className="stat-card">
          <UserCheck size={32} style={{ marginBottom: '1rem' }} />
          <h3>{stats.todayVisitors || 0}</h3>
          <p>Today's Visitors</p>
        </div>
      </div>

      <div className="card">
        <h2 style={{ marginBottom: '1rem' }}>Welcome, {user?.name}</h2>
        <p>Role: <strong style={{ textTransform: 'capitalize' }}>{user?.role}</strong></p>
        <p style={{ marginTop: '1rem', color: '#718096' }}>
          Use the navigation menu to manage flats, tenants, and visitors.
        </p>
      </div>
    </div>
  );

  const renderContent = () => {
    
    switch (activeTab) {
      // case 'dashboard':
      //   return renderDashboard();
      // case 'tenants':
      //   return user?.role === 'manager' ? <TenantManagement /> : renderDashboard();
      // case 'flats':
      //   return user?.role === 'manager' ? <FlatManagement /> : renderDashboard();
      // case 'transactions':
      //   return user?.role === 'manager' ? <TransactionManagement /> : renderDashboard();
      // case 'visitors':
      //   return (user?.role === 'manager' || user?.role === 'security') ? <VisitorManagement /> : renderDashboard();
      // case 'parking':
      //   return user?.role === 'security' ? <ParkingManagement /> : renderDashboard();
      // default:
      //   return renderDashboard();







        case 'dashboard':
        return renderDashboard();
      case 'tenants':
        return  <TenantManagement /> ;
      case 'flats':
        return <FlatManagement /> ;
      case 'transactions':
        return  <TransactionManagement /> ;
      case 'visitors':
        return  <VisitorManagement /> ;
      case 'parking':
        return <ParkingManagement /> ;
      default:
        return renderDashboard();
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab} userRole="manager">
      {renderContent()}
    </Layout>
  );
};

export default ManagerDashboard;