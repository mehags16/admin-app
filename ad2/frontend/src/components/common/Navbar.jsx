import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { LogOut, User, ShieldCheck, Briefcase } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="glass-card" style={{ 
      margin: '1.5rem', 
      padding: '1rem 2.5rem', 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      position: 'sticky',
      top: '1rem',
      zIndex: 100
    }}>
      <Link to="/" style={{ textDecoration: 'none' }}>
        <h2 className="gradient-text" style={{ fontSize: '1.75rem', fontWeight: 800 }}>ServicePort</h2>
      </Link>

      <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
        {user ? (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '0.75rem' }}>
              {user.role === 'admin' ? <ShieldCheck size={18} color="#818cf8" /> : user.role === 'client' ? <Briefcase size={18} color="#a855f7" /> : <User size={18} color="#0ea5e9" />}
              <span style={{ fontWeight: 600 }}>{user.name}</span>
              <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', opacity: 0.6 }}>({user.role})</span>
            </div>
            <button onClick={handleLogout} className="btn btn-outline" style={{ border: '1px solid rgba(239, 68, 68, 0.2)', color: '#ef4444' }}>
              <LogOut size={18} />
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-outline">Sign In</Link>
            <Link to="/register" className="btn btn-primary">Join Now</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
