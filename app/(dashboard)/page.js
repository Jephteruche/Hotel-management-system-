import { Users, BedDouble, CalendarCheck, DollarSign, TrendingUp, MoreVertical } from 'lucide-react';
import './dashboard.css';

export default function Dashboard() {
  const stats = [
    {
      title: 'Total Bookings',
      value: '142',
      trend: '+12.5%',
      isPositive: true,
      icon: <CalendarCheck size={24} />,
      color: 'var(--primary)'
    },
    {
      title: 'Active Guests',
      value: '56',
      trend: '+5.2%',
      isPositive: true,
      icon: <Users size={24} />,
      color: 'var(--warning)'
    },
    {
      title: 'Rooms Available',
      value: '12 / 50',
      trend: '-2.4%',
      isPositive: false,
      icon: <BedDouble size={24} />,
      color: 'var(--danger)'
    },
    {
      title: 'Revenue (Today)',
      value: '$4,250',
      trend: '+18.2%',
      isPositive: true,
      icon: <DollarSign size={24} />,
      color: 'var(--success)'
    }
  ];

  const recentBookings = [
    { id: 'BK-1042', guest: 'Michael Chen', room: '204', type: 'Deluxe', checkIn: 'Oct 24, 2026', checkOut: 'Oct 28, 2026', status: 'Checked In', amount: '$850' },
    { id: 'BK-1043', guest: 'Sarah Johnson', room: '312', type: 'Suite', checkIn: 'Oct 25, 2026', checkOut: 'Oct 30, 2026', status: 'Confirmed', amount: '$1,200' },
    { id: 'BK-1044', guest: 'David Smith', room: '105', type: 'Standard', checkIn: 'Oct 24, 2026', checkOut: 'Oct 26, 2026', status: 'Checked Out', amount: '$300' },
    { id: 'BK-1045', guest: 'Emma Wilson', room: '408', type: 'Suite', checkIn: 'Oct 26, 2026', checkOut: 'Nov 02, 2026', status: 'Pending', amount: '$2,100' },
  ];

  const getStatusBadge = (status) => {
    switch(status) {
      case 'Checked In': return <span className="badge badge-success">Checked In</span>;
      case 'Confirmed': return <span className="badge badge-primary">Confirmed</span>;
      case 'Checked Out': return <span className="badge badge-muted">Checked Out</span>;
      case 'Pending': return <span className="badge badge-warning">Pending</span>;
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
                {recentBookings.map((booking) => (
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
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
