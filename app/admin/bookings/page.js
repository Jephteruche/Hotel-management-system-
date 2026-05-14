'use client';

import { useState, useEffect } from 'react';
import { Search, Filter, Loader2 } from 'lucide-react';
// Reusing same CSS as dashboard for the table
import '../dashboard.css';

export default function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/bookings')
      .then(res => res.json())
      .then(data => {
        setBookings(data);
        setLoading(false);
      });
  }, []);

  const getStatusBadge = (status) => {
    switch(status) {
      case 'CHECKED_IN': return <span className="badge badge-success">Checked In</span>;
      case 'CONFIRMED': return <span className="badge badge-primary">Confirmed</span>;
      case 'CHECKED_OUT': return <span className="badge badge-muted">Checked Out</span>;
      case 'PENDING': return <span className="badge badge-warning">Pending</span>;
      default: return <span className="badge">{status}</span>;
    }
  };

  if (loading) return <div style={{display: 'flex', justifyContent: 'center', padding: '3rem'}}><Loader2 className="spinner" size={32} /></div>;

  return (
    <div className="dashboard-container">
      <div className="page-header" style={{display: 'flex', justifyContent: 'space-between', marginBottom: '2rem'}}>
        <div>
          <h1 className="page-title">Booking Management</h1>
          <p className="page-subtitle">View and manage all guest reservations.</p>
        </div>
        <button className="btn btn-primary">
          + New Booking
        </button>
      </div>

      <div className="filters-bar glass-card" style={{display: 'flex', justifyContent: 'space-between', padding: '1rem', marginBottom: '1.5rem', borderRadius: '12px'}}>
        <div className="search-box" style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
          <Search size={18} className="search-icon text-muted" />
          <input type="text" placeholder="Search guest or booking ID..." style={{border: 'none', background: 'transparent', outline: 'none'}} />
        </div>
        <div className="filter-actions" style={{display: 'flex', gap: '1rem'}}>
          <button className="btn-icon btn-filter" style={{display: 'flex', alignItems: 'center', gap: '0.5rem', border: '1px solid var(--border)', background: 'transparent', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer'}}>
            <Filter size={18} /> Filters
          </button>
        </div>
      </div>

      <div className="recent-bookings glass-card">
        <div className="table-responsive">
          <table className="modern-table">
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Guest</th>
                <th>Room</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Status</th>
                <th>Amount</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id}>
                  <td className="fw-600">{booking.id}</td>
                  <td>{booking.guest}</td>
                  <td>
                    <div className="room-info">
                      <span className="room-number">{booking.room}</span>
                      <span className="room-type" style={{fontSize: '0.8rem', color: 'var(--text-secondary)'}}>{booking.type}</span>
                    </div>
                  </td>
                  <td>{booking.checkIn}</td>
                  <td>{booking.checkOut}</td>
                  <td>{getStatusBadge(booking.status)}</td>
                  <td className="fw-600">{booking.amount}</td>
                  <td><button className="btn btn-sm" style={{padding: '0.25rem 0.75rem', fontSize: '0.85rem'}}>View</button></td>
                </tr>
              ))}
              {bookings.length === 0 && (
                <tr>
                  <td colSpan="8" style={{textAlign: 'center'}}>No bookings found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
