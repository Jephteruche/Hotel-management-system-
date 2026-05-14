'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LogOut, User as UserIcon } from 'lucide-react';
import './guest.css';

export default function GuestLayout({ children }) {
  const [isDark, setIsDark] = useState(false);
  const [userName, setUserName] = useState('Guest');
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    // We could fetch /api/user/me here to get exact name, 
    // or rely on headers/cookies in a more advanced setup.
    // For now we just use a generic icon.
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.setAttribute('data-theme', 'dark');
    else root.removeAttribute('data-theme');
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
          <h2>🏨 Luxe Guest</h2>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '2rem' }}>
            <Link href="/dashboard" className={`nav-link ${pathname === '/dashboard' ? 'active' : ''}`}>📊 Overview</Link>
            <Link href="/dashboard/rooms" className={`nav-link ${pathname === '/dashboard/rooms' ? 'active' : ''}`}>🛏️ Browse Rooms</Link>
            <Link href="/dashboard/bookings" className={`nav-link ${pathname === '/dashboard/bookings' ? 'active' : ''}`}>📅 My Bookings</Link>
            <Link href="/dashboard/billing" className={`nav-link ${pathname === '/dashboard/billing' ? 'active' : ''}`}>💳 My Bills</Link>
            <Link href="/dashboard/profile" className={`nav-link ${pathname === '/dashboard/profile' ? 'active' : ''}`}>👤 My Profile</Link>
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
          <div style={{ fontWeight: '600', fontSize: '1.25rem' }}>
            {pathname === '/dashboard' ? 'My Dashboard' : pathname.replace('/dashboard/', '').charAt(0).toUpperCase() + pathname.slice(pathname.lastIndexOf('/') + 1)}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button 
              onClick={() => setIsDark(!isDark)}
              style={{ background: 'var(--border)', padding: '0.5rem', borderRadius: '50%', width: '40px', height: '40px', fontSize: '1.2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', border: 'none' }}
            >
              {isDark ? '☀️' : '🌙'}
            </button>
            <Link href="/dashboard/profile">
              <div style={{ 
                width: '40px', 
                height: '40px', 
                borderRadius: '50%', 
                background: 'var(--primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                cursor: 'pointer'
              }}>
                <UserIcon size={20} />
              </div>
            </Link>
          </div>
        </header>
        
        <main className="page-content">
          {children}
        </main>
      </div>
    </div>
  );
}
