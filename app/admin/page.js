'use client';

import { useState, useEffect } from 'react';
import { Users, BedDouble, CalendarCheck, DollarSign, TrendingUp, MoreVertical, Loader2 } from 'lucide-react';
import './dashboard.css';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/stats')
      .then(res => res.json())
      .then(json => {
        setData(json);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load stats:', err);
        setLoading(false);
      });
  }, []);

  if (loading || !data) return <div style={{display: 'flex', justifyContent: 'center', padding: '3rem'}}><Loader2 className="spinner" size={32} /></div>;

  const stats = [
    {
      title: 'Total Bookings',
      value: data.totalBookings,
      trend: '+12.5%',
      isPositive: true,
      icon: <CalendarCheck size={24} />,
      color: 'var(--primary)'
    },
    {
      title: 'Active Guests',
      value: data.activeGuests,
      trend: '+5.2%',
      isPositive: true,
      icon: <Users size={24} />,
      color: 'var(--warning)'
    },
    {
      title: 'Rooms Available',
      value: `${data.availableRooms} / ${data.totalRooms}`,
      trend: '-2.4%',
      isPositive: false,
      icon: <BedDouble size={24} />,
      color: 'var(--danger)'
    },
    {
      title: 'Revenue (Today)',
      value: `$${data.todayRevenue}`,
      trend: '+18.2%',
      isPositive: true,
      icon: <DollarSign size={24} />,
      color: 'var(--success)'
    }
  ];

  const getStatusBadge = (status) => {
    switch(status) {
      case 'CHECKED_IN': return <span className="badge badge-success">Checked In</span>;
      case 'CONFIRMED': return <span className="badge badge-primary">Confirmed</span>;
      case 'CHECKED_OUT': return <span className="badge badge-muted">Checked Out</span>;
      case 'PENDING': return <span className="badge badge-warning">Pending</span>;
      default: return <span className="badge">{status}</span>;
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h1 className="page-title">Dashboard Overview</h1>
          <p className="page-subtitle">Welcome back! Here's what's happening at Luxe today.</p>
        </div>
        <button className="btn btn-primary">
          + New Booking
        </button>
      </div>

      <div className="stats-grid">
        {stats.map((stat, i) => (
          <div key={i} className="stat-card glass-card">
            <div className="stat-header">
              <div className="stat-icon" style={{ color: stat.color, backgroundColor: `${stat.color}15` }}>
                {stat.icon}
              </div>
              <div className={`stat-trend ${stat.isPositive ? 'trend-up' : 'trend-down'}`}>
                {stat.isPositive ? <TrendingUp size={14} /> : <TrendingUp size={14} style={{ transform: 'scaleY(-1)' }} />}
                {stat.trend}
              </div>
            </div>
            <div className="stat-info">
              <h3>{stat.title}</h3>
              <p>{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-content">
        <div className="recent-bookings glass-card">
          <div className="card-header">
            <h2>Recent Bookings</h2>
            <button className="btn-icon"><MoreVertical size={20} /></button>
          </div>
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
                </tr>
              </thead>
              <tbody>
                {data.recentBookings.map((booking) => (
                  <tr key={booking.id}>
                    <td className="fw-600">{booking.id}</td>
                    <td>{booking.guest}</td>
                    <td>
                      <div className="room-info">
                        <span className="room-number">{booking.room}</span>
                        <span className="room-type">{booking.type}</span>
                      </div>
                    </td>
                    <td>{booking.checkIn}</td>
                    <td>{booking.checkOut}</td>
                    <td>{getStatusBadge(booking.status)}</td>
                    <td className="fw-600">{booking.amount}</td>
                  </tr>
                ))}
                {data.recentBookings.length === 0 && (
                  <tr>
                    <td colSpan="7" style={{textAlign: 'center'}}>No recent bookings found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
