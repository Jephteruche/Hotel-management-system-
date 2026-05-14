'use client';

import { useState, useEffect } from 'react';
import { Loader2, Calendar } from 'lucide-react';
// Reusing same CSS as dashboard for the table
import '../guest.css';

export default function GuestBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/user/bookings')
      .then(res => res.json())
      .then(data => {
        setBookings(data);
        setLoading(false);
      });
  }, []);

  const getStatusBadge = (status) => {
    switch(status) {
      case 'CHECKED_IN': return <span className="badge badge-success" style={{background: 'rgba(34,197,94,0.1)', color: '#22c55e', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: '600'}}>Checked In</span>;
      case 'CONFIRMED': return <span className="badge badge-primary" style={{background: 'rgba(59,130,246,0.1)', color: '#3b82f6', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: '600'}}>Confirmed</span>;
      case 'CHECKED_OUT': return <span className="badge badge-muted" style={{background: 'rgba(100,116,139,0.1)', color: '#64748b', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: '600'}}>Checked Out</span>;
      case 'PENDING': return <span className="badge badge-warning" style={{background: 'rgba(245,158,11,0.1)', color: '#f59e0b', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: '600'}}>Pending</span>;
      default: return <span className="badge">{status}</span>;
    }
  };

  if (loading) return <div style={{display: 'flex', justifyContent: 'center', padding: '3rem'}}><Loader2 className="spinner" size={32} /></div>;

  return (
    <div className="guest-container">
      <div className="guest-header">
        <h1>My Bookings</h1>
        <p>View your upcoming and past stays.</p>
      </div>

      <div className="bookings-list" style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
        {bookings.map((booking) => (
          <div key={booking.id} className="booking-card glass-card" style={{padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <div style={{display: 'flex', gap: '1.5rem', alignItems: 'center'}}>
               <div style={{background: 'var(--border)', width: '60px', height: '60px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)'}}>
                  <Calendar size={24} />
               </div>
               <div>
                  <h3 style={{marginBottom: '0.25rem'}}>{booking.room.type} Room</h3>
                  <p style={{color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem'}}>
                     {new Date(booking.checkInDate).toLocaleDateString()} - {new Date(booking.checkOutDate).toLocaleDateString()}
                  </p>
                  {getStatusBadge(booking.status)}
               </div>
            </div>
            <div style={{textAlign: 'right'}}>
               <p style={{fontSize: '1.25rem', fontWeight: '700'}}>${booking.totalAmount}</p>
               <p style={{color: 'var(--text-secondary)', fontSize: '0.85rem'}}>Total</p>
               <button className="btn btn-sm" style={{marginTop: '0.5rem', background: 'transparent', border: '1px solid var(--border)', padding: '0.25rem 0.75rem', borderRadius: '6px', cursor: 'pointer'}}>View Details</button>
            </div>
          </div>
        ))}
        {bookings.length === 0 && (
          <div className="glass-card" style={{padding: '3rem', textAlign: 'center'}}>
            <p>You have no bookings yet.</p>
            <a href="/dashboard/rooms" className="btn btn-primary" style={{marginTop: '1rem', display: 'inline-block', textDecoration: 'none'}}>Book a Room</a>
          </div>
        )}
      </div>
    </div>
  );
}
