import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { 
  Home, 
  Users, 
  Building, 
  CreditCard, 
  UserCheck, 
  Car,
  LogOut,
  Settings,
  BarChart3
} from 'lucide-react';

const Layout = ({ children, activeTab, setActiveTab, userRole }) => {
  const { user, logout } = useAuth();

  const getNavigationItems = () => {
    const commonItems = [
      { id: 'dashboard', label: 'Dashboard', icon: Home },
    ];
    console.log(userRole);

    switch (userRole) {
      case 'admin':
        return [
          ...commonItems,
          { id: 'apartments', label: 'Apartments', icon: Building },
          { id: 'flats', label: 'Flats', icon: Home },
          { id: 'staff', label: 'Staff', icon: UserCheck },
          { id: 'tenants', label: 'Tenants', icon: Users },
          { id: 'transactions', label: 'Transactions', icon: CreditCard },
          { id: 'reports', label: 'Reports', icon: BarChart3 },
        ];
      case 'manager':
        return [
          ...commonItems,
          { id: 'tenants', label: 'Tenants', icon: Users },
          { id: 'flats', label: 'Flats', icon: Home },
          { id: 'transactions', label: 'Transactions', icon: CreditCard },
          { id: 'visitors', label: 'Visitors', icon: UserCheck },
        ];
      case 'security':
        return [
          ...commonItems,
          { id: 'tenants', label: 'Tenants', icon: Users },
          { id: 'visitors', label: 'Visitors', icon: UserCheck },
          { id: 'parking', label: 'Parking', icon: Car },
        ];
      case 'staff':
        return [
          ...commonItems,
          { id: 'profile', label: 'My Profile', icon: Users },
          { id: 'payments', label: 'My Payments', icon: CreditCard },
          { id: 'parking', label: 'Parking Slot', icon: Car },
        ];
      default: // maintenance and other staff
        return [
          ...commonItems,
        ];
    }
  };

  const navigationItems = getNavigationItems();

  return (
    <div className="dashboard-container">
      <nav className="sidebar">
        <div>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Building size={24} />
            Apartment Hub
          </h2>
          <ul className="nav-menu">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id} className="nav-item">
                  <a
                    href="#"
                    className={`nav-link ${activeTab === item.id ? 'active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveTab(item.id);
                    }}
                  >
                    <Icon size={20} />
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
        
        <div style={{ marginTop: 'auto', paddingTop: '2rem' }}>
          <button
            onClick={logout}
            className="nav-link logout-btn"
            style={{ width: '100%', background: 'rgba(255,255,255,0.1)', border: 'none' }}
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </nav>

      <main className="main-content">
        <header className="header">
          <h1>
            {navigationItems.find(item => item.id === activeTab)?.label || 'Dashboard'}
          </h1>
          <div className="user-info">
            <span>Welcome, {user?.name}</span>
            <span style={{ 
              backgroundColor: '#4299e1', 
              color: 'white', 
              padding: '0.25rem 0.75rem', 
              borderRadius: '12px',
              fontSize: '0.75rem',
              textTransform: 'uppercase',
              fontWeight: '500'
            }}>
              {user?.role}
            </span>
          </div>
        </header>
        
        {children}
      </main>
    </div>
  );
};

export default Layout;