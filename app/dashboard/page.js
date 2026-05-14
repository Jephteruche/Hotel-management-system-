'use client';

import { useState, useEffect } from 'react';
import { CalendarCheck, CreditCard, Loader2 } from 'lucide-react';
import './guest.css';

export default function GuestDashboardPage() {
  const [stats, setStats] = useState({ bookings: 0, spent: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app we'd fetch /api/user/stats here
    setTimeout(() => {
      setStats({ bookings: 2, spent: 450 });
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) return <div style={{display: 'flex', justifyContent: 'center', padding: '3rem'}}><Loader2 className="spinner" size={32} /></div>;

  return (
    <div className="guest-container">
      <div className="guest-header">
        <h1>Welcome Back!</h1>
        <p>Manage your stays and explore available rooms at Luxe HMS.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card glass-card">
          <div className="stat-icon" style={{ color: 'var(--primary)', backgroundColor: 'rgba(37,99,235,0.1)' }}>
            <CalendarCheck size={24} />
          </div>
          <div className="stat-info">
            <h3>Total Stays</h3>
            <p>{stats.bookings}</p>
          </div>
        </div>
        <div className="stat-card glass-card">
          <div className="stat-icon" style={{ color: 'var(--success)', backgroundColor: 'rgba(34,197,94,0.1)' }}>
            <CreditCard size={24} />
          </div>
          <div className="stat-info">
            <h3>Total Spent</h3>
            <p>${stats.spent}</p>
          </div>
        </div>
      </div>
      
      <div className="glass-card" style={{marginTop: '2rem', padding: '2rem', textAlign: 'center'}}>
         <h2>Ready for your next stay?</h2>
         <p style={{color: 'var(--text-secondary)', margin: '1rem 0 2rem'}}>Explore our available rooms and book your next vacation.</p>
         <a href="/dashboard/rooms" className="btn btn-primary" style={{textDecoration: 'none'}}>Browse Rooms</a>
      </div>
    </div>
  );
}
