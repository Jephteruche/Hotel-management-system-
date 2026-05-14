'use client';

import { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import '../guest.css';

export default function GuestRoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/user/rooms')
      .then(res => res.json())
      .then(data => {
        setRooms(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <div style={{display: 'flex', justifyContent: 'center', padding: '3rem'}}><Loader2 className="spinner" size={32} /></div>;

  return (
    <div className="guest-container">
      <div className="guest-header">
        <h1>Browse Available Rooms</h1>
        <p>Find the perfect room for your stay.</p>
      </div>

      <div className="rooms-grid">
        {rooms.map((room) => (
          <div key={room.id} className="room-card glass-card">
            <div className="room-card-header">
              <span className="room-number">{room.type} Room</span>
            </div>
            
            <div className="room-image-placeholder">
              <span>{room.type} Image</span>
            </div>

            <div className="room-details">
              <div className="detail-item">
                <span className="detail-label">Floor</span>
                <span className="detail-value">{room.floor}</span>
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

            <button className="btn btn-primary" style={{width: '100%'}}>Book Now</button>
          </div>
        ))}
        {rooms.length === 0 && <p>No rooms available at the moment.</p>}
      </div>
    </div>
  );
}
