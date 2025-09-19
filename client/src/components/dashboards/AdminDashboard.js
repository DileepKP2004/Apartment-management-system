import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Layout from '../common/Layout';
import ApartmentManagement from '../admin/ApartmentManagement';
import FlatManagement from '../admin/FlatManagement';
import StaffManagement from '../admin/StaffManagement';
import TenantManagement from '../admin/TenantManagement';
import TransactionManagement from '../admin/TransactionManagement';
import { Building, Users, Home, CreditCard, UserCheck, Car } from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const [apartments, flats, tenants, transactions] = await Promise.all([
        axios.get('/api/apartments'),
        axios.get('/api/flats'),
        axios.get('/api/tenants'),
        axios.get('/api/transactions')
      ]);

      setStats({
        totalApartments: apartments.data.length,
        totalFlats: flats.data.length,
        occupiedFlats: flats.data.filter(f => f.status === 'occupied').length,
        totalTenants: tenants.data.length,
        totalRevenue: transactions.data.reduce((sum, t) => sum + parseFloat(t.amount_paid), 0),
        recentTransactions: transactions.data.slice(0, 5)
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
          <Building size={32} style={{ marginBottom: '1rem' }} />
          <h3>{stats.totalApartments || 0}</h3>
          <p>Total Apartments</p>
        </div>
        <div className="stat-card">
          <Home size={32} style={{ marginBottom: '1rem' }} />
          <h3>{stats.totalFlats || 0}</h3>
          <p>Total Flats</p>
        </div>
        <div className="stat-card">
          <Users size={32} style={{ marginBottom: '1rem' }} />
          <h3>{stats.totalTenants || 0}</h3>
          <p>Total Tenants</p>
        </div>
        <div className="stat-card">
          <CreditCard size={32} style={{ marginBottom: '1rem' }} />
          <h3>${(stats.totalRevenue || 0).toLocaleString()}</h3>
          <p>Total Revenue</p>
        </div>
      </div>

      <div className="card">
        <h2 style={{ marginBottom: '1rem' }}>Recent Transactions</h2>
        {stats.recentTransactions && stats.recentTransactions.length > 0 ? (
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Tenant</th>
                <th>Amount</th>
                <th>Payment Method</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentTransactions.map((transaction) => (
                <tr key={transaction.transaction_id}>
                  <td>{new Date(transaction.payment_date).toLocaleDateString()}</td>
                  <td>{transaction.tenant_name}</td>
                  <td>${transaction.amount_paid}</td>
                  <td style={{ textTransform: 'capitalize' }}>
                    {transaction.mode_of_payment.replace('_', ' ')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No recent transactions</p>
        )}
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return renderDashboard();
      case 'apartments':
        return <ApartmentManagement />;
      case 'flats':
        return <FlatManagement />;
      case 'staff':
        return <StaffManagement />;
      case 'tenants':
        return <TenantManagement />;
      case 'transactions':
        return <TransactionManagement />;
      default:
        return renderDashboard();
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab} userRole="admin">
      {renderContent()}
    </Layout>
  );
};

export default AdminDashboard;