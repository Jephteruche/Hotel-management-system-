import { Search, Calendar, User, Clock, ChevronDown, CheckCircle2, XCircle } from 'lucide-react';
import './bookings.css';

export default function BookingsPage() {
  const bookings = [
    { id: 'BK-1042', guest: 'Michael Chen', room: '204', type: 'Deluxe', checkIn: 'Oct 24, 2026', checkOut: 'Oct 28, 2026', status: 'Checked In', amount: '$850' },
    { id: 'BK-1043', guest: 'Sarah Johnson', room: '312', type: 'Suite', checkIn: 'Oct 25, 2026', checkOut: 'Oct 30, 2026', status: 'Confirmed', amount: '$1,200' },
    { id: 'BK-1044', guest: 'David Smith', room: '105', type: 'Standard', checkIn: 'Oct 24, 2026', checkOut: 'Oct 26, 2026', status: 'Checked Out', amount: '$300' },
    { id: 'BK-1045', guest: 'Emma Wilson', room: '408', type: 'Suite', checkIn: 'Oct 26, 2026', checkOut: 'Nov 02, 2026', status: 'Pending', amount: '$2,100' },
    { id: 'BK-1046', guest: 'James Brown', room: '201', type: 'Double', checkIn: 'Oct 27, 2026', checkOut: 'Oct 29, 2026', status: 'Cancelled', amount: '$400' },
  ];

  const getStatusBadge = (status) => {
    switch(status) {
      case 'Checked In': return <span className="badge badge-success"><CheckCircle2 size={14} /> Checked In</span>;
      case 'Confirmed': return <span className="badge badge-primary"><CheckCircle2 size={14} /> Confirmed</span>;
      case 'Checked Out': return <span className="badge badge-muted"><Clock size={14} /> Checked Out</span>;
      case 'Pending': return <span className="badge badge-warning"><Clock size={14} /> Pending</span>;
      case 'Cancelled': return <span className="badge badge-danger"><XCircle size={14} /> Cancelled</span>;
      default: return <span className="badge">{status}</span>;
    }
  };

  return (
    <div className="bookings-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Reservations</h1>
          <p className="page-subtitle">Manage bookings, check availability, and process payments.</p>
        </div>
        <button className="btn btn-primary">
          + Create Booking
        </button>
      </div>

      <div className="availability-check glass-card">
        <h3>Quick Availability Check</h3>
        <div className="check-form">
          <div className="form-group">
            <label>Check In</label>
            <div className="input-with-icon">
              <Calendar size={18} className="icon" />
              <input type="date" />
            </div>
          </div>
          <div className="form-group">
            <label>Check Out</label>
            <div className="input-with-icon">
              <Calendar size={18} className="icon" />
              <input type="date" />
            </div>
          </div>
          <div className="form-group">
            <label>Guests</label>
            <div className="input-with-icon">
              <User size={18} className="icon" />
              <select>
                <option>1 Adult</option>
                <option>2 Adults</option>
                <option>2 Adults, 1 Child</option>
                <option>3 Adults</option>
                <option>4 Adults</option>
              </select>
            </div>
          </div>
          <button className="btn btn-secondary check-btn">Check</button>
        </div>
      </div>

      <div className="bookings-list glass-card">
        <div className="list-header">
          <div className="search-box">
            <Search size={18} className="search-icon" />
            <input type="text" placeholder="Search by booking ID or guest name..." />
          </div>
          <button className="btn-icon">
            <ChevronDown size={20} />
          </button>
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
                <th>Actions</th>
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
                      <span className="room-type">{booking.type}</span>
                    </div>
                  </td>
                  <td>{booking.checkIn}</td>
                  <td>{booking.checkOut}</td>
                  <td>{getStatusBadge(booking.status)}</td>
                  <td className="fw-600">{booking.amount}</td>
                  <td>
                    <button className="action-link">View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
