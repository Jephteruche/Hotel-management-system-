import { UserPlus, PackagePlus, Users, Package, AlertTriangle } from 'lucide-react';
import './staff.css';

export default function StaffInventoryPage() {
  const staffMembers = [
    { id: 'S-01', name: 'Maria Garcia', role: 'Housekeeping', shift: 'Morning', phone: '555-0123' },
    { id: 'S-02', name: 'John Doe', role: 'Front Desk', shift: 'Evening', phone: '555-0124' },
    { id: 'S-03', name: 'Rosa Lopez', role: 'Housekeeping', shift: 'Night', phone: '555-0125' },
    { id: 'S-04', name: 'Alice Smith', role: 'Manager', shift: 'Morning', phone: '555-0126' },
  ];

  const inventoryItems = [
    { id: 'INV-1', name: 'Towels (Standard)', category: 'Linens', quantity: 150, threshold: 50 },
    { id: 'INV-2', name: 'Soap Bars', category: 'Toiletries', quantity: 45, threshold: 100 },
    { id: 'INV-3', name: 'Shampoo Bottles', category: 'Toiletries', quantity: 12, threshold: 50 },
    { id: 'INV-4', name: 'Bed Sheets (Queen)', category: 'Linens', quantity: 85, threshold: 30 },
  ];

  return (
    <div className="staff-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Staff & Inventory</h1>
          <p className="page-subtitle">Manage personnel schedules and track hotel supplies.</p>
        </div>
      </div>

      <div className="split-view">
        <div className="staff-section glass-card">
          <div className="section-header">
            <div className="section-title">
              <Users className="text-primary" size={24} />
              <h2>Staff Directory</h2>
            </div>
            <button className="btn-icon text-primary"><UserPlus size={20} /></button>
          </div>
          
          <div className="staff-list">
            {staffMembers.map(staff => (
              <div key={staff.id} className="staff-card">
                <div className="staff-avatar">{staff.name.charAt(0)}</div>
                <div className="staff-info">
                  <h4>{staff.name}</h4>
                  <p>{staff.role} • {staff.shift} Shift</p>
                </div>
                <div className="staff-contact">
                  <span className="badge badge-muted">{staff.phone}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="inventory-section glass-card">
          <div className="section-header">
            <div className="section-title">
              <Package className="text-warning" size={24} />
              <h2>Inventory Tracking</h2>
            </div>
            <button className="btn-icon text-warning"><PackagePlus size={20} /></button>
          </div>

          <div className="inventory-list">
            {inventoryItems.map(item => {
              const isLow = item.quantity <= item.threshold;
              return (
                <div key={item.id} className={`inventory-card ${isLow ? 'border-danger' : ''}`}>
                  <div className="inventory-info">
                    <h4>{item.name}</h4>
                    <p>{item.category}</p>
                  </div>
                  <div className="inventory-status">
                    {isLow && <AlertTriangle size={16} className="text-danger" />}
                    <div className="qty-display">
                      <span className={`qty-number ${isLow ? 'text-danger fw-700' : 'fw-600'}`}>
                        {item.quantity}
                      </span>
                      <span className="qty-threshold">/ {item.threshold} min</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
