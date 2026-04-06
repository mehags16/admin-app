import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Mail, Lock, User, ShieldCheck, Briefcase, ChevronRight } from 'lucide-react';

const AuthForm = ({ type = 'login', initialRole = 'user' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: initialRole,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const result = type === 'login' 
      ? await login(formData.email, formData.password, formData.role)
      : await register(formData);

    if (result.success) {
      const role = result.user.role;
      if (role === 'admin') navigate('/admin');
      else if (role === 'client') navigate('/client');
      else navigate('/user');
    } else {
      setError(result.message);
    }
    setLoading(false);
  };

  return (
    <div className="glass-card animate-fade-in" style={{ 
      maxWidth: '500px', 
      margin: '2rem auto', 
      padding: '3rem 2.5rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '2.5rem'
    }}>
      <div style={{ textAlign: 'center' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.75rem' }}>
          {type === 'login' ? 'Sign In' : 'Create Account'}
        </h2>
        <p style={{ color: 'var(--text-muted)' }}>
          {type === 'login' ? 'Welcome back to the portal' : 'Start your professional journey'}
        </p>
      </div>

      {error && (
        <div style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', padding: '1rem', borderRadius: '0.75rem', border: '1px solid rgba(239, 68, 68, 0.2)', textAlign: 'center' }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Role Segmented Control */}
        <div className="input-group">
          <label style={{ fontSize: '0.9rem', marginBottom: '0.75rem' }}>Continue as</label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5rem', background: 'rgba(0,0,0,0.2)', padding: '0.4rem', borderRadius: '1rem' }}>
            {['user', 'client', 'admin'].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setFormData({ ...formData, role: r })}
                className={`btn ${formData.role === r ? 'btn-primary' : 'btn-outline'}`}
                style={{ padding: '0.6rem', fontSize: '0.85rem', textTransform: 'capitalize', border: 'none' }}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {type === 'register' && (
          <div className="input-group">
            <label>Full Name</label>
            <div style={{ position: 'relative' }}>
              <User size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="text"
                name="name"
                placeholder="John Doe"
                style={{ paddingLeft: '3rem' }}
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          </div>
        )}

        <div className="input-group">
          <label>Email Address</label>
          <div style={{ position: 'relative' }}>
            <Mail size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="email"
              name="email"
              placeholder="name@example.com"
              style={{ paddingLeft: '3rem' }}
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="input-group">
          <label>Password</label>
          <div style={{ position: 'relative' }}>
            <Lock size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              style={{ paddingLeft: '3rem' }}
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <button type="submit" className="btn btn-primary" style={{ height: '3.5rem', marginTop: '1rem' }} disabled={loading}>
          {loading ? 'Processing...' : (
            <>
              {type === 'login' ? 'Sign In Internally' : 'Register Now'}
              <ChevronRight size={18} />
            </>
          )}
        </button>
      </form>

      <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
        {type === 'login' ? (
          <>New to ServicePort? <button onClick={() => navigate('/register')} style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 700, cursor: 'pointer' }}>Create Plan</button></>
        ) : (
          <>Already a member? <button onClick={() => navigate('/login')} style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 700, cursor: 'pointer' }}>Sign In</button></>
        )}
      </div>
    </div>
  );
};

export default AuthForm;
