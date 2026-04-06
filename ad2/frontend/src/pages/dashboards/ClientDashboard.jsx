import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { Search, Phone, User as UserIcon, Star, MapPin, Filter, MessageSquare } from 'lucide-react';

const providers = [
  { id: 1, name: "Arun Kumar", category: "Carpenter", city: "Chennai", contact: "+91 98765 43210", rating: 4.8 },
  { id: 2, name: "Suresh Raina", category: "Plumber", city: "Chennai", contact: "+91 87654 32109", rating: 4.9 },
  { id: 3, name: "Vijay Sethupathi", category: "Electrician", city: "Chennai", contact: "+91 76543 21098", rating: 4.7 },
  { id: 4, name: "Mariappan", category: "Carpenter", city: "Chennai", contact: "+91 91234 56789", rating: 4.6 },
  { id: 5, name: "Karthik", category: "Plumber", city: "Chennai", contact: "+91 82234 56780", rating: 4.5 },
];

const ClientDashboard = () => {
    const { user } = useAuth();
    const [searchTerm, setSearchTerm] = useState('');

    const filteredProviders = providers.filter(p => 
        p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="animate-fade-in" style={{ padding: '3.5rem', maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ marginBottom: '4rem' }}>
                <h1 className="gradient-text" style={{ fontSize: '3.5rem', fontWeight: 900, marginBottom: '1rem' }}>Search Portal</h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)' }}>Welcome, <span style={{ color: 'var(--text-main)', fontWeight: 700 }}>{user?.name}</span>. Find the right hands for your project.</p>
            </div>

            {/* Search Bar */}
            <div style={{ position: 'relative', marginBottom: '3.5rem' }}>
                <Search size={24} style={{ position: 'absolute', left: '1.5rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input 
                    type="text" 
                    placeholder="Search by category (e.g. Carpenter) or name..." 
                    className="glass-card"
                    style={{ 
                        width: '100%', 
                        padding: '1.5rem 1.5rem 1.5rem 4rem', 
                        borderRadius: '1.5rem', 
                        fontSize: '1.2rem',
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid var(--glass-border)',
                        color: 'white',
                        outline: 'none'
                    }}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
                {filteredProviders.length > 0 ? filteredProviders.map(p => (
                    <div key={p.id} className="glass-card" style={{ padding: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: '1rem', background: 'linear-gradient(135deg, #6366f1, #a855f7)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <UserIcon size={30} color="white" />
                            </div>
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.25rem' }}>
                                    <h3 style={{ fontSize: '1.4rem', fontWeight: 800 }}>{p.name}</h3>
                                    <span style={{ fontSize: '0.75rem', background: 'rgba(255,255,255,0.1)', padding: '0.2rem 0.6rem', borderRadius: '0.5rem', textTransform: 'uppercase', fontWeight: 700 }}>{p.category}</span>
                                </div>
                                <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><MapPin size={14} /> {p.city}</span>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Star size={14} fill="#f59e0b" color="#f59e0b" /> {p.rating}</span>
                                </div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <div style={{ padding: '0.75rem 1.5rem', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', borderRadius: '0.75rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <Phone size={18} />
                                {p.contact}
                            </div>
                            <button className="btn btn-outline"><MessageSquare size={18} /> Chat</button>
                        </div>
                    </div>
                )) : (
                    <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
                        <Filter size={48} style={{ marginBottom: '1rem', opacity: 0.2 }} />
                        <p>No professionals found matching your search.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ClientDashboard;
