import { Brush, CheckSquare, Clock, AlertCircle } from 'lucide-react';
import './housekeeping.css';

export default function HousekeepingPage() {
  const rooms = [
    { number: '101', type: 'Single', status: 'Clean', assignedTo: 'Maria G.', priority: 'Low' },
    { number: '102', type: 'Double', status: 'Dirty', assignedTo: 'Unassigned', priority: 'High' },
    { number: '103', type: 'Double', status: 'In Progress', assignedTo: 'Rosa L.', priority: 'Medium' },
    { number: '104', type: 'Suite', status: 'Inspected', assignedTo: 'Elena S.', priority: 'Low' },
    { number: '105', type: 'Single', status: 'Dirty', assignedTo: 'Maria G.', priority: 'Medium' },
    { number: '201', type: 'Suite', status: 'In Progress', assignedTo: 'Rosa L.', priority: 'High' },
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Clean': return <CheckSquare size={16} className="text-success" />;
      case 'Dirty': return <AlertCircle size={16} className="text-danger" />;
      case 'In Progress': return <Brush size={16} className="text-warning" />;
      case 'Inspected': return <CheckSquare size={16} className="text-primary" />;
      default: return null;
    }
  };

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'High': return <span className="badge badge-danger">High Priority</span>;
      case 'Medium': return <span className="badge badge-warning">Medium Priority</span>;
      case 'Low': return <span className="badge badge-muted">Low Priority</span>;
      default: return null;
    }
  };

  return (
    <div className="hk-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Housekeeping</h1>
          <p className="page-subtitle">Track cleaning schedules and room conditions.</p>
        </div>
        <button className="btn btn-primary">
          Assign Tasks
        </button>
      </div>

      <div className="hk-stats">
        <div className="hk-stat-card glass-card">
          <div className="stat-value text-danger">2</div>
          <div className="stat-label">Dirty Rooms</div>
        </div>
        <div className="hk-stat-card glass-card">
          <div className="stat-value text-warning">2</div>
          <div className="stat-label">In Progress</div>
        </div>
        <div className="hk-stat-card glass-card">
          <div className="stat-value text-success">1</div>
          <div className="stat-label">Clean</div>
        </div>
        <div className="hk-stat-card glass-card">
          <div className="stat-value text-primary">1</div>
          <div className="stat-label">Inspected</div>
        </div>
      </div>

      <div className="hk-grid">
        {rooms.map((room) => (
          <div key={room.number} className="hk-card glass-card">
            <div className="hk-card-header">
              <h3>Room {room.number}</h3>
              {getPriorityBadge(room.priority)}
            </div>
            
            <div className="hk-card-body">
              <div className="hk-detail">
                <span className="label">Status:</span>
                <span className={`value status-${room.status.replace(' ', '-').toLowerCase()}`}>
                  {getStatusIcon(room.status)} {room.status}
                </span>
              </div>
              <div className="hk-detail">
                <span className="label">Assigned To:</span>
                <span className="value fw-600">{room.assignedTo}</span>
              </div>
              <div className="hk-detail">
                <span className="label">Room Type:</span>
                <span className="value">{room.type}</span>
              </div>
            </div>

            <div className="hk-card-actions">
              <button className="btn-action update">Update Status</button>
              <button className="btn-action reassign">Reassign</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
