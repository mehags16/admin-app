import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Settings, Users, BarChart, LogOut } from 'lucide-react';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <nav className="dashboard-nav">
        <div className="logo">AdminPanel</div>
        <button onClick={handleLogout} className="logout-btn">
          <LogOut size={20} /> Logout
        </button>
      </nav>
      <main className="dashboard-main">
        <header>
          <h1>Welcome, Admin {user?.username}</h1>
          <p>Manage users and system settings</p>
        </header>
        <div className="stats-grid">
          <div className="stat-card">
            <Users size={32} />
            <h3>Total Users</h3>
            <p className="stat-value">1,248</p>
          </div>
          <div className="stat-card">
            <BarChart size={32} />
            <h3>Site Traffic</h3>
            <p className="stat-value">+12.4%</p>
          </div>
          <div className="stat-card">
            <Settings size={32} />
            <h3>System Health</h3>
            <p className="stat-value">Good</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
