import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Layout from '../common/Layout';
import { useAuth } from '../../contexts/AuthContext';
import { CreditCard, Home, UserCheck, User } from 'lucide-react';

const TenantDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [profile, setProfile] = useState({});
  const [transactions, setTransactions] = useState([]);
  const [parkingSlot, setParkingSlot] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    fetchTenantData();
  }, []);

  const fetchTenantData = async () => {
    try {
      const [profileRes, transactionsRes, parkingRes] = await Promise.all([
        axios.get('/api/tenants/profile'),
        axios.get('/api/transactions'),
        axios.get('/api/parking/tenant')
      ]);

      setProfile(profileRes.data);
      setTransactions(transactionsRes.data);
      setParkingSlot(parkingRes.data);
    } catch (error) {
      console.error('Error fetching tenant data:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderDashboard = () => (
    <div>
      <div className="stats-grid">
        <div className="stat-card">
          <Home size={32} style={{ marginBottom: '1rem' }} />
          <h3>Floor {profile.floor_no || 'N/A'}</h3>
          <p>My Floor</p>
        </div>
        <div className="stat-card">
          <CreditCard size={32} style={{ marginBottom: '1rem' }} />
          <h3>{transactions.length}</h3>
          <p>Total Payments</p>
        </div>
        <div className="stat-card">
          <CreditCard size={32} style={{ marginBottom: '1rem' }} />
          <h3>${transactions.reduce((sum, t) => sum + parseFloat(t.amount_paid), 0).toLocaleString()}</h3>
          <p>Total Paid</p>
        </div>
        <div className="stat-card">
          <Home size={32} style={{ marginBottom: '1rem' }} />
          <h3>{parkingSlot ? `Slot ${parkingSlot.slot_id}` : 'No Slot'}</h3>
          <p>Parking Slot</p>
        </div>
      </div>

      <div className="card">
        <h2 style={{ marginBottom: '1rem' }}>Recent Payments</h2>
        {transactions.length > 0 ? (
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Amount</th>
                <th>Payment Method</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {transactions.slice(0, 5).map((transaction) => (
                <tr key={transaction.transaction_id}>
                  <td>{new Date(transaction.payment_date).toLocaleDateString()}</td>
                  <td>${transaction.amount_paid}</td>
                  <td style={{ textTransform: 'capitalize' }}>
                    {transaction.mode_of_payment.replace('_', ' ')}
                  </td>
                  <td>{transaction.description || 'N/A'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No payment history available</p>
        )}
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="card">
      <h2 style={{ marginBottom: '1rem' }}>My Profile</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
        <div>
          <label className="form-label">Name</label>
          <p style={{ padding: '0.75rem', background: '#f7fafc', borderRadius: '6px' }}>
            {profile.name}
          </p>
        </div>
        <div>
          <label className="form-label">Email</label>
          <p style={{ padding: '0.75rem', background: '#f7fafc', borderRadius: '6px' }}>
            {profile.email}
          </p>
        </div>
        <div>
          <label className="form-label">Phone</label>
          <p style={{ padding: '0.75rem', background: '#f7fafc', borderRadius: '6px' }}>
            {profile.phone_no}
          </p>
        </div>
        <div>
          <label className="form-label">Building Address</label>
          <p style={{ padding: '0.75rem', background: '#f7fafc', borderRadius: '6px' }}>
            {profile.building_address}
          </p>
        </div>
      </div>
    </div>
  );

  const renderPayments = () => (
    <div className="card">
      <h2 style={{ marginBottom: '1rem' }}>Payment History</h2>
      {transactions.length > 0 ? (
        <table className="table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Amount</th>
              <th>Payment Method</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction.transaction_id}>
                <td>{new Date(transaction.payment_date).toLocaleDateString()}</td>
                <td>${transaction.amount_paid}</td>
                <td style={{ textTransform: 'capitalize' }}>
                  {transaction.mode_of_payment.replace('_', ' ')}
                </td>
                <td>{transaction.description || 'N/A'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No payment history available</p>
      )}
    </div>
  );

  const renderParking = () => (
    <div className="card">
      <h2 style={{ marginBottom: '1rem' }}>My Parking Slot</h2>
      {parkingSlot ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
          <div>
            <label className="form-label">Slot Number</label>
            <p style={{ padding: '0.75rem', background: '#f7fafc', borderRadius: '6px' }}>
              {parkingSlot.slot_id}
            </p>
          </div>
          <div>
            <label className="form-label">Status</label>
            <p style={{ padding: '0.75rem', background: '#f7fafc', borderRadius: '6px' }}>
              {parkingSlot.status}
            </p>
          </div>
          <div>
            <label className="form-label">Building</label>
            <p style={{ padding: '0.75rem', background: '#f7fafc', borderRadius: '6px' }}>
              {parkingSlot.building_address}
            </p>
          </div>
        </div>
      ) : (
        <p>No parking slot assigned. Please contact management.</p>
      )}
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return renderDashboard();
      case 'profile':
        return renderProfile();
      case 'payments':
        return renderPayments();
      case 'parking':
        return renderParking();
      default:
        return renderDashboard();
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab} userRole="tenant">
      {renderContent()}
    </Layout>
  );
};

export default TenantDashboard;