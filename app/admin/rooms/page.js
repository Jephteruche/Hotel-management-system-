'use client';

import { useState, useEffect } from 'react';
import { Search, Filter, Plus, Edit2, Trash2, Loader2 } from 'lucide-react';
import './rooms.css';

export default function RoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/rooms')
      .then(res => res.json())
      .then(data => {
        setRooms(data);
        setLoading(false);
      });
  }, []);

  const getStatusClass = (status) => {
    switch (status) {
      case 'AVAILABLE': return 'status-available';
      case 'OCCUPIED': return 'status-occupied';
      case 'CLEANING': return 'status-cleaning';
      case 'MAINTENANCE': return 'status-maintenance';
      default: return '';
    }
  };

  if (loading) return <div style={{display: 'flex', justifyContent: 'center', padding: '3rem'}}><Loader2 className="spinner" size={32} /></div>;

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
            <option value="CLASSIC">Classic</option>
            <option value="DELUXE">Deluxe</option>
            <option value="PREMIUM">Premium</option>
          </select>
          <select className="filter-select">
            <option value="">All Statuses</option>
            <option value="AVAILABLE">Available</option>
            <option value="OCCUPIED">Occupied</option>
            <option value="CLEANING">Cleaning</option>
            <option value="MAINTENANCE">Maintenance</option>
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
                {room.status.charAt(0) + room.status.slice(1).toLowerCase()}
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
