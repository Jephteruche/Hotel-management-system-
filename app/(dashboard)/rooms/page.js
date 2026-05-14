import { Search, Filter, Plus, Edit2, Trash2 } from 'lucide-react';
import './rooms.css';

export default function RoomsPage() {
  const rooms = [
    { id: 1, number: '101', type: 'Single', status: 'Available', price: 120, capacity: 1 },
    { id: 2, number: '102', type: 'Double', status: 'Occupied', price: 180, capacity: 2 },
    { id: 3, number: '103', type: 'Double', status: 'Available', price: 180, capacity: 2 },
    { id: 4, number: '104', type: 'Suite', status: 'Maintenance', price: 350, capacity: 4 },
    { id: 5, number: '105', type: 'Single', status: 'Cleaning', price: 120, capacity: 1 },
    { id: 6, number: '201', type: 'Suite', status: 'Available', price: 350, capacity: 4 },
    { id: 7, number: '202', type: 'Double', status: 'Occupied', price: 180, capacity: 2 },
    { id: 8, number: '203', type: 'Double', status: 'Available', price: 180, capacity: 2 },
  ];

  const getStatusClass = (status) => {
    switch (status) {
      case 'Available': return 'status-available';
      case 'Occupied': return 'status-occupied';
      case 'Cleaning': return 'status-cleaning';
      case 'Maintenance': return 'status-maintenance';
      default: return '';
    }
  };

  return (
    <div className="rooms-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Room Management</h1>
          <p className="page-subtitle">Manage hotel rooms, statuses, and pricing.</p>
        </div>
        <button className="btn btn-primary">
          <Plus size={18} /> Add Room
        </button>
      </div>

      <div className="filters-bar glass-card">
        <div className="search-box">
          <Search size={18} className="search-icon" />
          <input type="text" placeholder="Search room number..." />
        </div>
        <div className="filter-actions">
          <select className="filter-select">
            <option value="">All Types</option>
            <option value="Single">Single</option>
            <option value="Double">Double</option>
            <option value="Suite">Suite</option>
          </select>
          <select className="filter-select">
            <option value="">All Statuses</option>
            <option value="Available">Available</option>
            <option value="Occupied">Occupied</option>
            <option value="Cleaning">Cleaning</option>
            <option value="Maintenance">Maintenance</option>
          </select>
          <button className="btn-icon btn-filter">
            <Filter size={18} /> Filters
          </button>
        </div>
      </div>

      <div className="rooms-grid">
        {rooms.map((room) => (
          <div key={room.id} className="room-card glass-card">
            <div className="room-card-header">
              <span className="room-number">Room {room.number}</span>
              <div className={`status-indicator ${getStatusClass(room.status)}`}>
                <span className="status-dot"></span>
                {room.status}
              </div>
            </div>
            
            <div className="room-image-placeholder">
              <span>{room.type} Image</span>
            </div>

            <div className="room-details">
              <div className="detail-item">
                <span className="detail-label">Type</span>
                <span className="detail-value">{room.type}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Capacity</span>
                <span className="detail-value">{room.capacity} Person{room.capacity > 1 ? 's' : ''}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Price/Night</span>
                <span className="detail-value fw-600">${room.price}</span>
              </div>
            </div>

            <div className="room-actions">
              <button className="btn-action edit"><Edit2 size={16} /> Edit</button>
              <button className="btn-action delete"><Trash2 size={16} /> Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
