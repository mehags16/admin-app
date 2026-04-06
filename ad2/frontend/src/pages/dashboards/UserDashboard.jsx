import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { Search, Heart, Clock, Phone, User as UserIcon, Star, MapPin } from 'lucide-react';

const providers = [
  { id: 1, name: "Arun Kumar", category: "Carpenter", city: "Chennai", contact: "+91 98765 43210", rating: 4.8 },
  { id: 2, name: "Suresh Raina", category: "Plumber", city: "Chennai", contact: "+91 87654 32109", rating: 4.9 },
  { id: 3, name: "Vijay Sethupathi", category: "Electrician", city: "Chennai", contact: "+91 76543 21098", rating: 4.7 },
  { id: 4, name: "Mariappan", category: "Carpenter", city: "Chennai", contact: "+91 91234 56789", rating: 4.6 },
  { id: 5, name: "Karthik", category: "Plumber", city: "Chennai", contact: "+91 82234 56780", rating: 4.5 },
];

const UserDashboard = () => {
    const { user } = useAuth();
    
    return (
        <div className="animate-fade-in" style={{ padding: '3rem', maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ marginBottom: '4rem' }}>
                <h1 className="gradient-text" style={{ fontSize: '3.5rem', fontWeight: 900, marginBottom: '1rem' }}>Welcome, {user?.name}</h1>
                <p style={{ fontSize: '1.2rem', opacity: 0.7 }}>Find trusted professionals in <span style={{ color: 'var(--primary)', fontWeight: 700 }}>Chennai</span></p>
            </div>

            <h2 style={{ marginBottom: '2rem', fontSize: '1.75rem', fontWeight: 800 }}>Available Professionals</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
                {providers.map(p => (
                    <div key={p.id} className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div>
                                <span style={{ fontSize: '0.75rem', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', padding: '0.25rem 0.75rem', borderRadius: '1rem', fontWeight: 700 }}>{p.category}</span>
                                <h3 style={{ marginTop: '0.5rem', fontSize: '1.25rem', fontWeight: 700 }}>{p.name}</h3>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                <Star size={14} fill="#f59e0b" color="#f59e0b" />
                                <span style={{ fontWeight: 600 }}>{p.rating}</span>
                            </div>
                        </div>
                        
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-muted)' }}>
                            <MapPin size={16} />
                            <span style={{ fontSize: '0.9rem' }}>{p.city}</span>
                        </div>
                        
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.5rem', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '0.75rem' }}>
                            <Phone size={18} color="#10b981" />
                            <span style={{ fontWeight: 700, letterSpacing: '0.05em' }}>{p.contact}</span>
                        </div>

                        <button className="btn btn-primary" style={{ marginTop: '1rem' }}>Book Service</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default UserDashboard;
