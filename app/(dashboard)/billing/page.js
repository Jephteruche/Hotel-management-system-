import { Receipt, DollarSign, Download, Search, Filter, CreditCard, Banknote } from 'lucide-react';
import './billing.css';

export default function BillingPage() {
  const transactions = [
    { id: 'INV-001', guest: 'Michael Chen', date: 'Oct 24, 2026', amount: '$850.00', status: 'Paid', method: 'Credit Card' },
    { id: 'INV-002', guest: 'Sarah Johnson', date: 'Oct 25, 2026', amount: '$1,200.00', status: 'Pending', method: 'Credit Card' },
    { id: 'INV-003', guest: 'David Smith', date: 'Oct 24, 2026', amount: '$300.00', status: 'Paid', method: 'Cash' },
    { id: 'INV-004', guest: 'Emma Wilson', date: 'Oct 26, 2026', amount: '$420.00', status: 'Refunded', method: 'Bank Transfer' },
    { id: 'INV-005', guest: 'James Brown', date: 'Oct 27, 2026', amount: '$950.00', status: 'Paid', method: 'Credit Card' },
  ];

  return (
    <div className="billing-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Billing & Payments</h1>
          <p className="page-subtitle">Track invoices, payments, and revenue.</p>
        </div>
        <button className="btn btn-primary">
          <Receipt size={18} /> Create Invoice
        </button>
      </div>

      <div className="revenue-summary">
        <div className="revenue-card glass-card">
          <div className="revenue-icon bg-success-light">
            <DollarSign className="text-success" size={24} />
          </div>
          <div className="revenue-info">
            <h3>Total Collected</h3>
            <p className="amount">$124,500</p>
            <span className="trend positive">+15% this month</span>
          </div>
        </div>
        
        <div className="revenue-card glass-card">
          <div className="revenue-icon bg-warning-light">
            <DollarSign className="text-warning" size={24} />
          </div>
          <div className="revenue-info">
            <h3>Pending Payments</h3>
            <p className="amount">$8,240</p>
            <span className="trend">14 invoices pending</span>
          </div>
        </div>

        <div className="revenue-card glass-card">
          <div className="revenue-icon bg-primary-light">
            <CreditCard className="text-primary" size={24} />
          </div>
          <div className="revenue-info">
            <h3>Card Transactions</h3>
            <p className="amount">85%</p>
            <span className="trend positive">Most popular method</span>
          </div>
        </div>
      </div>

      <div className="transactions-list glass-card">
        <div className="list-header">
          <h2>Recent Transactions</h2>
          <div className="filter-actions">
            <div className="search-box">
              <Search size={18} className="search-icon" />
              <input type="text" placeholder="Search invoices..." />
            </div>
            <button className="btn-icon">
              <Filter size={20} />
            </button>
          </div>
        </div>

        <div className="table-responsive">
          <table className="modern-table">
            <thead>
              <tr>
                <th>Invoice ID</th>
                <th>Guest</th>
                <th>Date</th>
                <th>Method</th>
                <th>Status</th>
                <th>Amount</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((txn) => (
                <tr key={txn.id}>
                  <td className="fw-600 text-primary">{txn.id}</td>
                  <td>{txn.guest}</td>
                  <td className="text-muted">{txn.date}</td>
                  <td>
                    <div className="payment-method">
                      {txn.method === 'Credit Card' ? <CreditCard size={14} /> : <Banknote size={14} />}
                      {txn.method}
                    </div>
                  </td>
                  <td>
                    <span className={`badge badge-${txn.status === 'Paid' ? 'success' : txn.status === 'Pending' ? 'warning' : 'muted'}`}>
                      {txn.status}
                    </span>
                  </td>
                  <td className="fw-600">{txn.amount}</td>
                  <td>
                    <button className="btn-icon" title="Download PDF">
                      <Download size={18} />
                    </button>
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
