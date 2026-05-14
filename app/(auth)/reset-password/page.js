'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Lock, Loader2 } from 'lucide-react';
import '../login/login.css';

export default function ResetPasswordPage() {
  const [formData, setFormData] = useState({ password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token');

  useEffect(() => {
    if (!token) {
      setError("Invalid or missing reset token");
    }
  }, [token]);

  const update = (field, val) => setFormData(p => ({ ...p, [field]: val }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) return;
    
    setLoading(true);
    setError('');
    setSuccess('');

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token,
          password: formData.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Failed to reset password');

      setSuccess(data.message);
      setTimeout(() => router.push('/login'), 2000);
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
          <div className="logo-icon">🔒</div>
          <h2>Set New Password</h2>
          <p>Please enter your new password below</p>
        </div>

        {error && <div className="login-error">{error}</div>}
        {success && <div className="login-error" style={{ background: 'rgba(34,197,94,0.1)', color: '#22c55e', borderColor: 'rgba(34,197,94,0.2)' }}>{success}</div>}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <label>New Password</label>
            <div className="input-with-icon">
              <Lock size={18} className="icon" />
              <input
                type="password"
                value={formData.password}
                onChange={e => update('password', e.target.value)}
                placeholder="••••••••"
                required
                minLength={6}
                disabled={!token}
              />
            </div>
          </div>

          <div className="input-group">
            <label>Confirm New Password</label>
            <div className="input-with-icon">
              <Lock size={18} className="icon" />
              <input
                type="password"
                value={formData.confirmPassword}
                onChange={e => update('confirmPassword', e.target.value)}
                placeholder="••••••••"
                required
                minLength={6}
                disabled={!token}
              />
            </div>
          </div>

          <button type="submit" className="login-btn" disabled={loading || success || !token}>
            {loading ? <Loader2 className="spinner" size={20} /> : 'Reset Password'}
          </button>
        </form>

        <p className="register-link">
          <Link href="/login">Back to Login</Link>
        </p>
      </div>
    </div>
  );
}
