import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, User, LogOut } from 'lucide-react';

const UserDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <nav className="dashboard-nav">
        <div className="logo">MyService</div>
        <button onClick={handleLogout} className="logout-btn">
          <LogOut size={20} /> Logout
        </button>
      </nav>
      <main className="dashboard-main">
        <header>
          <h1>Hello, {user?.username}</h1>
          <p>Welcome back to your personalized space</p>
        </header>
        <div className="stats-grid">
          <div className="stat-card blue">
            <ShoppingBag size={32} />
            <h3>My Orders</h3>
            <p className="stat-value">5 Active</p>
          </div>
          <div className="stat-card pink">
            <Heart size={32} />
            <h3>Favorites</h3>
            <p className="stat-value">12 Items</p>
          </div>
          <div className="stat-card purple">
            <User size={32} />
            <h3>Profile</h3>
            <p className="stat-value">Verify</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserDashboard;
