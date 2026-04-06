import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, User, Briefcase, ChevronRight, Zap, Target, Award } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();

  const handleRoleSelection = (role) => {
    navigate(`/login?role=${role}`);
  };

  return (
    <div className="animate-fade-in" style={{ padding: '4rem 2rem', maxWidth: '1400px', margin: '0 auto' }}>
      {/* Hero Section */}
      <section style={{ textAlign: 'center', marginBottom: '6rem' }}>
        <div style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', padding: '0.4rem 1rem', borderRadius: '2rem', display: 'inline-block', marginBottom: '1.5rem', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
          Now Live: The Professional Network
        </div>
        <h1 style={{ fontSize: '5rem', fontWeight: 900, lineHeight: 1.1, marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
          Choose your <span className="gradient-text">Destination</span>
        </h1>
        <p style={{ fontSize: '1.4rem', color: 'var(--text-muted)', maxWidth: '800px', margin: '0 auto', lineHeight: 1.6 }}>
          A secure, high-performance platform for service management, administrative control, and exceptional client experiences.
        </p>
      </section>

      {/* Role Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2.5rem' }}>
        {/* Admin Card */}
        <div className="glass-card" style={{ padding: '3.5rem 3rem', display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          <div style={{ background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2), transparent)', width: '70px', height: '70px', borderRadius: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ShieldCheck size={36} color="#818cf8" />
          </div>
          <h3 style={{ fontSize: '2rem', fontWeight: 800 }}>Administrator</h3>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, fontSize: '1.1rem' }}>
            System oversight, security management, and platform health monitoring.
          </p>
          <button onClick={() => handleRoleSelection('admin')} className="btn btn-primary" style={{ width: '100%', height: '3.5rem' }}>
            Log in as Admin
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Client Card */}
        <div className="glass-card" style={{ padding: '3.5rem 3rem', display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          <div style={{ background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.2), transparent)', width: '70px', height: '70px', borderRadius: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Briefcase size={36} color="#a855f7" />
          </div>
          <h3 style={{ fontSize: '2rem', fontWeight: 800 }}>Client</h3>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, fontSize: '1.1rem' }}>
            Manage service listings, track business growth, and interact with professional teams.
          </p>
          <button onClick={() => handleRoleSelection('client')} className="btn btn-primary" style={{ width: '100%', height: '3.5rem', background: 'linear-gradient(135deg, #a855f7, #ec4899)' }}>
            Log in as Client
            <ChevronRight size={20} />
          </button>
        </div>

        {/* User Card */}
        <div className="glass-card" style={{ padding: '3.5rem 3rem', display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          <div style={{ background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.2), transparent)', width: '70px', height: '70px', borderRadius: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <User size={36} color="#0ea5e9" />
          </div>
          <h3 style={{ fontSize: '2rem', fontWeight: 800 }}>Standard User</h3>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, fontSize: '1.1rem' }}>
            Discover top-tier services, browse professional portfolios, and book with confidence.
          </p>
          <button onClick={() => handleRoleSelection('user')} className="btn btn-primary" style={{ width: '100%', height: '3.5rem', background: 'linear-gradient(135deg, #0ea5e9, #6366f1)' }}>
            Log in as User
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Trust & Features Section */}
      <div style={{ marginTop: '8rem', display: 'flex', justifyContent: 'center', gap: '6rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-muted)' }}>
          <Zap size={20} />
          <span style={{ fontWeight: 600 }}>Ultra-Fast Response</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-muted)' }}>
          <Target size={20} />
          <span style={{ fontWeight: 600 }}>Precision Matching</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-muted)' }}>
          <Award size={20} />
          <span style={{ fontWeight: 600 }}>Verified Credentials</span>
        </div>
      </div>
    </div>
  );
};

export default Home;
