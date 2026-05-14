'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Mail, Lock, Loader2, Eye, EyeOff, User, BadgeCheck } from 'lucide-react';
import './login.css';

export default function LoginPage() {
  const [mode, setMode] = useState('guest'); // 'guest' | 'admin'
  const [formData, setFormData] = useState({ staffId: '', name: '', email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const update = (field, val) => setFormData(p => ({ ...p, [field]: val }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const body = mode === 'admin'
        ? { mode: 'admin', staffId: formData.staffId, name: formData.name, password: formData.password }
        : { mode: 'guest', email: formData.email, password: formData.password };

      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Failed to login');

      const role = data.user?.role;
      if (['ADMIN', 'MANAGER', 'RECEPTIONIST'].includes(role)) {
        router.push('/admin');
      } else {
        router.push('/dashboard');
      }
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="logo-icon">🏨</div>
          <h2>Welcome to Luxe HMS</h2>
          <p>Sign in to continue</p>
        </div>

        {/* Mode tabs */}
        <div className="login-tabs">
          <button
            className={`tab-btn ${mode === 'guest' ? 'active' : ''}`}
            onClick={() => { setMode('guest'); setError(''); }}
            type="button"
          >
            👤 Guest Login
          </button>
          <button
            className={`tab-btn ${mode === 'admin' ? 'active' : ''}`}
            onClick={() => { setMode('admin'); setError(''); }}
            type="button"
          >
            🛡️ Staff Login
          </button>
        </div>

        {error && <div className="login-error">{error}</div>}

        <form onSubmit={handleSubmit} className="login-form">
          {mode === 'admin' ? (
            <>
              <div className="input-group">
                <label>Staff ID</label>
                <div className="input-with-icon">
                  <BadgeCheck size={18} className="icon" />
                  <input
                    type="text"
                    value={formData.staffId}
                    onChange={e => update('staffId', e.target.value)}
                    placeholder="e.g. admin1"
                    required
                  />
                </div>
              </div>
              <div className="input-group">
                <label>Full Name</label>
                <div className="input-with-icon">
                  <User size={18} className="icon" />
                  <input
                    type="text"
                    value={formData.name}
                    onChange={e => update('name', e.target.value)}
                    placeholder="Your registered name"
                    required
                  />
                </div>
              </div>
            </>
          ) : (
            <div className="input-group">
              <label>Email Address</label>
              <div className="input-with-icon">
                <Mail size={18} className="icon" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={e => update('email', e.target.value)}
                  placeholder="you@email.com"
                  required
                />
              </div>
            </div>
          )}

          <div className="input-group">
            <label>Password</label>
            <div className="input-with-icon">
              <Lock size={18} className="icon" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={e => update('password', e.target.value)}
                placeholder="••••••••"
                required
              />
              <button type="button" className="icon-right" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {mode === 'guest' && (
            <div className="forgot-password">
              <Link href="/forgot-password">Forgot password?</Link>
            </div>
          )}

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? <Loader2 className="spinner" size={20} /> : 'Sign In'}
          </button>
        </form>

        {mode === 'guest' && (
          <p className="register-link">
            Don&apos;t have an account? <Link href="/register">Create one</Link>
          </p>
        )}
      </div>
    </div>
  );
}
