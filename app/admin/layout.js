'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';

export default function DashboardLayout({ children }) {
  const [isDark, setIsDark] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // Basic theming logic
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
  }, [isDark]);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  };

  return (
    <div className="layout-wrapper">
      <aside className="sidebar" style={{ display: 'flex', flexDirection: 'column' }}>
        <div>
          <h2>🏨 Luxe HMS</h2>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '2rem' }}>
            <Link href="/admin" className={`nav-link ${pathname === '/admin' ? 'active' : ''}`}>📊 Dashboard</Link>
            <Link href="/admin/rooms" className={`nav-link ${pathname === '/admin/rooms' ? 'active' : ''}`}>🛏️ Rooms</Link>
            <Link href="/admin/bookings" className={`nav-link ${pathname === '/admin/bookings' ? 'active' : ''}`}>📅 Bookings</Link>
            <Link href="/admin/guests" className={`nav-link ${pathname === '/admin/guests' ? 'active' : ''}`}>👥 Guests</Link>
            <Link href="/admin/billing" className={`nav-link ${pathname === '/admin/billing' ? 'active' : ''}`}>💳 Billing</Link>
            <Link href="/admin/housekeeping" className={`nav-link ${pathname === '/admin/housekeeping' ? 'active' : ''}`}>🧹 Housekeeping</Link>
            <Link href="/admin/staff" className={`nav-link ${pathname === '/admin/staff' ? 'active' : ''}`}>👔 Staff & Inventory</Link>
          </nav>
        </div>
        <div style={{ marginTop: 'auto', paddingBottom: '1rem' }}>
          <button onClick={handleLogout} className="btn-secondary" style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>
      
      <div className="main-content">
        <header className="header">
          <div style={{ fontWeight: '600', fontSize: '1.25rem' }}>{pathname === '/admin' ? 'Dashboard' : pathname.replace('/admin/', '').charAt(0).toUpperCase() + pathname.replace('/admin/', '').slice(1)}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button 
              onClick={() => setIsDark(!isDark)}
              style={{ background: 'var(--border)', padding: '0.5rem', borderRadius: '50%', width: '40px', height: '40px', fontSize: '1.2rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              {isDark ? '☀️' : '🌙'}
            </button>
            <div style={{ 
              width: '40px', 
              height: '40px', 
              borderRadius: '50%', 
              background: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}>
              A
            </div>
          </div>
        </header>
        
        <main className="page-content">
          {children}
        </main>
      </div>
    </div>
  );
}
