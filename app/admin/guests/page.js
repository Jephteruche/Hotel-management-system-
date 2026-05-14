import { Search, UserPlus, FileText, Phone, Mail, Award, CheckCircle } from 'lucide-react';
import './guests.css';

export default function GuestsPage() {
  const guests = [
    { id: 'G-2051', name: 'Michael Chen', email: 'm.chen@example.com', phone: '+1 555-0101', stays: 4, status: 'In House', isVip: true },
    { id: 'G-2052', name: 'Sarah Johnson', email: 's.johnson@example.com', phone: '+1 555-0102', stays: 1, status: 'Arriving', isVip: false },
    { id: 'G-2053', name: 'David Smith', email: 'd.smith@example.com', phone: '+1 555-0103', stays: 12, status: 'Checked Out', isVip: true },
    { id: 'G-2054', name: 'Emma Wilson', email: 'e.wilson@example.com', phone: '+1 555-0104', stays: 2, status: 'Arriving', isVip: false },
    { id: 'G-2055', name: 'James Brown', email: 'j.brown@example.com', phone: '+1 555-0105', stays: 1, status: 'In House', isVip: false },
  ];

  return (
    <div className="guests-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Front Desk & Guests</h1>
          <p className="page-subtitle">Manage guest profiles, check-ins, and check-outs.</p>
        </div>
        <button className="btn btn-primary">
          <UserPlus size={18} /> New Guest Profile
        </button>
      </div>

      <div className="quick-actions-bar">
        <div className="action-card glass-card check-in-card">
          <div className="action-info">
            <h3>Arriving Today</h3>
            <p>12 Guests</p>
          </div>
          <button className="btn btn-secondary">Process Check-ins</button>
        </div>
        <div className="action-card glass-card check-out-card">
          <div className="action-info">
            <h3>Departing Today</h3>
            <p>8 Guests</p>
          </div>
          <button className="btn btn-secondary">Process Check-outs</button>
        </div>
      </div>

      <div className="guest-list glass-card">
        <div className="list-header">
          <h2>Guest Directory</h2>
          <div className="search-box">
            <Search size={18} className="search-icon" />
            <input type="text" placeholder="Search guests by name or email..." />
          </div>
        </div>

        <div className="table-responsive">
          <table className="modern-table">
            <thead>
              <tr>
                <th>Guest Details</th>
                <th>Contact</th>
                <th>History</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {guests.map((guest) => (
                <tr key={guest.id}>
                  <td>
                    <div className="guest-profile">
                      <div className="guest-avatar">{guest.name.charAt(0)}</div>
                      <div className="guest-info">
                        <span className="guest-name">
                          {guest.name}
                          {guest.isVip && <Award size={14} className="vip-icon" title="VIP Guest" />}
                        </span>
                        <span className="guest-id">{guest.id}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="contact-info">
                      <span><Mail size={14} /> {guest.email}</span>
                      <span><Phone size={14} /> {guest.phone}</span>
                    </div>
                  </td>
                  <td>
                    <span className="stays-badge">{guest.stays} Stays</span>
                  </td>
                  <td>
                    <span className={`badge badge-${guest.status === 'In House' ? 'success' : guest.status === 'Arriving' ? 'primary' : 'muted'}`}>
                      {guest.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-icon" title="View Profile"><FileText size={18} /></button>
                      {guest.status === 'Arriving' && (
                        <button className="btn-icon text-primary" title="Check In"><CheckCircle size={18} /></button>
                      )}
                    </div>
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
