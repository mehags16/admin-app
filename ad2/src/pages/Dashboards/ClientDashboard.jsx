import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Briefcase, CreditCard, PieChart, LogOut } from 'lucide-react';

const ClientDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <nav className="dashboard-nav">
        <div className="logo">ClientPanel</div>
        <button onClick={handleLogout} className="logout-btn">
          <LogOut size={20} /> Logout
        </button>
      </nav>
      <main className="dashboard-main">
        <header>
          <h1>Welcome, {user?.username} (Client)</h1>
          <p>Monitor your services and billing</p>
        </header>
        <div className="stats-grid">
          <div className="stat-card green">
            <Briefcase size={32} />
            <h3>Active Services</h3>
            <p className="stat-value">24 Active</p>
          </div>
          <div className="stat-card orange">
            <CreditCard size={32} />
            <h3>Owed Balance</h3>
            <p className="stat-value">$1,250</p>
          </div>
          <div className="stat-card teal">
            <PieChart size={32} />
            <h3>Performance</h3>
            <p className="stat-value">+8.2%</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ClientDashboard;
