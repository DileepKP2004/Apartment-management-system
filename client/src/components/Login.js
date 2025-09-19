import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Building, Users, Shield } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState('staff');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login({ email, password }, userType);
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      <div style={{
        background: 'white',
        padding: '2rem',
        borderRadius: '12px',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        width: '100%',
        maxWidth: '400px'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <Building size={48} style={{ color: '#667eea', marginBottom: '1rem' }} />
          <h1 style={{ fontSize: '1.875rem', fontWeight: '700', marginBottom: '0.5rem' }}>
            Apartment Management
          </h1>
          <p style={{ color: '#718096' }}>Sign in to your account</p>
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">User Type</label>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
              <button
                type="button"
                onClick={() => setUserType('staff')}
                style={{
                  flex: 1,
                  padding: '0.75rem',
                  border: userType === 'staff' ? '2px solid #4299e1' : '1px solid #cbd5e0',
                  borderRadius: '6px',
                  background: userType === 'staff' ? '#ebf8ff' : 'white',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem'
                }}
              >
                <Shield size={16} />
                Staff/Admin
              </button>
              <button
                type="button"
                onClick={() => setUserType('tenant')}
                style={{
                  flex: 1,
                  padding: '0.75rem',
                  border: userType === 'tenant' ? '2px solid #4299e1' : '1px solid #cbd5e0',
                  borderRadius: '6px',
                  background: userType === 'tenant' ? '#ebf8ff' : 'white',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem'
                }}
              >
                <Users size={16} />
                Tenant
              </button>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '0.75rem',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              fontSize: '1rem',
              fontWeight: '500',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1
            }}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div style={{ marginTop: '1.5rem', padding: '1rem', background: '#f7fafc', borderRadius: '6px' }}>
          <p style={{ fontSize: '0.875rem', color: '#718096', marginBottom: '0.5rem' }}>Demo Credentials:</p>
          <p style={{ fontSize: '0.75rem', color: '#4a5568' }}>
            <strong>Admin:</strong> admin@apartment.com / password<br />
            <strong>Tenant:</strong> alice@email.com / password
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;