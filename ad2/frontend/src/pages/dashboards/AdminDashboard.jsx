import React from 'react';
import { ShieldCheck, Activity, Users, Settings } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

const AdminDashboard = () => {
    const { user } = useAuth();
    return (
        <div className="animate-fade-in" style={{ padding: '3rem', maxWidth: '1200px', margin: '0 auto' }}>
            <h1 className="gradient-text" style={{ fontSize: '3.5rem', fontWeight: 900, marginBottom: '1rem' }}>Admin Console</h1>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '3rem' }}>
                Welcome back, <span style={{ color: 'var(--text-main)', fontWeight: 700 }}>{user?.name || 'Administrator'}</span>. Here is your system overview.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
                <div className="glass-card" style={{ padding: '2rem' }}>
                    <Activity size={24} color="#818cf8" style={{ marginBottom: '1rem' }} />
                    <h3>System Health</h3>
                    <p style={{ opacity: 0.7 }}>99.9% Uptime</p>
                </div>
                <div className="glass-card" style={{ padding: '2rem' }}>
                    <Users size={24} color="#a855f7" style={{ marginBottom: '1rem' }} />
                    <h3>Registered Users</h3>
                    <p style={{ opacity: 0.7 }}>1,280 Active</p>
                </div>
                <div className="glass-card" style={{ padding: '2rem' }}>
                    <Settings size={24} color="#0ea5e9" style={{ marginBottom: '1rem' }} />
                    <h3>Global Config</h3>
                    <p style={{ opacity: 0.7 }}>Ready to deploy</p>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
