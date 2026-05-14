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
            <Link href="/" className={`nav-link ${pathname === '/' ? 'active' : ''}`}>📊 Dashboard</Link>
            <Link href="/rooms" className={`nav-link ${pathname === '/rooms' ? 'active' : ''}`}>🛏️ Rooms</Link>
            <Link href="/bookings" className={`nav-link ${pathname === '/bookings' ? 'active' : ''}`}>📅 Bookings</Link>
            <Link href="/guests" className={`nav-link ${pathname === '/guests' ? 'active' : ''}`}>👥 Guests</Link>
            <Link href="/billing" className={`nav-link ${pathname === '/billing' ? 'active' : ''}`}>💳 Billing</Link>
            <Link href="/housekeeping" className={`nav-link ${pathname === '/housekeeping' ? 'active' : ''}`}>🧹 Housekeeping</Link>
            <Link href="/staff" className={`nav-link ${pathname === '/staff' ? 'active' : ''}`}>👔 Staff & Inventory</Link>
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
          <div style={{ fontWeight: '600', fontSize: '1.25rem' }}>{pathname === '/' ? 'Dashboard' : pathname.replace('/', '').charAt(0).toUpperCase() + pathname.slice(2)}</div>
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
