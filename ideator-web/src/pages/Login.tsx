import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../api';
import { C } from '../theme';

export default function Login() {
  const [email, setEmail] = useState('admin@ideator.com');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await login(email, password);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/dashboard');
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  const demoLogin = () => {
    localStorage.setItem('token', 'demo-token');
    localStorage.setItem('user', JSON.stringify({ id: '1', name: 'Admin User', email: 'admin@ideator.com', role: 'admin' }));
    navigate('/dashboard');
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: `linear-gradient(160deg, rgba(5,15,40,0.97) 0%, rgba(8,25,80,0.93) 40%, rgba(10,40,120,0.88) 70%, rgba(20,60,150,0.85) 100%), url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1600&q=80') center/cover no-repeat`,
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'flex-start', padding: '40px 16px 32px', position: 'relative', overflow: 'hidden',
    }}>
      {/* Blue glow blobs */}
      <div style={{ position: 'absolute', top: -60, left: -100, width: 400, height: 400, borderRadius: '50%', background: 'rgba(30,80,200,0.18)', filter: 'blur(80px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: 80, right: -80, width: 320, height: 320, borderRadius: '50%', background: 'rgba(59,130,246,0.15)', filter: 'blur(70px)', pointerEvents: 'none' }} />

      {/* Dot grid top-right */}
      <div style={{ position: 'absolute', top: 60, right: 30, opacity: 0.2 }}>
        {[...Array(5)].map((_, r) => (
          <div key={r} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
            {[...Array(5)].map((_, c) => (
              <div key={c} style={{ width: 3, height: 3, borderRadius: '50%', background: '#fff' }} />
            ))}
          </div>
        ))}
      </div>

      {/* Shield icon + Logo */}
      <div style={{ textAlign: 'center', marginBottom: 12, position: 'relative', zIndex: 1 }}>
        {/* Shield */}
        <div style={{ marginBottom: 12 }}>
          <svg width="52" height="60" viewBox="0 0 52 60" fill="none">
            <path d="M26 2L4 12V28C4 41 14 52 26 58C38 52 48 41 48 28V12L26 2Z" fill="rgba(59,130,246,0.25)" stroke="#3B82F6" strokeWidth="2"/>
            <path d="M18 30l6 6 10-12" stroke="#3B82F6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        {/* Ideator logo */}
        <img src="/logo.png" alt="Ideator" style={{ width: 180, filter: 'brightness(0) invert(1)', display: 'block', margin: '0 auto 14px' }} />

        <div style={{ color: 'rgba(255,255,255,0.85)', fontSize: 22, fontWeight: 800, letterSpacing: 0.5 }}>
          <span style={{ color: C.accent }}>IDEATOR</span> Control
        </div>
        <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, marginTop: 4 }}>
          Smart Event Management & Operations Platform
        </div>
      </div>

      {/* Card */}
      <div style={{
        background: 'rgba(255,255,255,0.97)', borderRadius: 24, padding: '32px 28px',
        width: '100%', maxWidth: 420, boxShadow: '0 24px 80px rgba(0,0,0,0.35)',
        position: 'relative', zIndex: 1, marginTop: 8,
      }}>
        {/* Avatar icon */}
        <div style={{ textAlign: 'center', marginBottom: 16 }}>
          <div style={{
            width: 56, height: 56, borderRadius: 28, background: C.accent + '18',
            display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto',
          }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="8" r="4" stroke={C.accent} strokeWidth="2"/>
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke={C.accent} strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
        </div>

        <h2 style={{ textAlign: 'center', fontSize: 22, fontWeight: 800, color: C.text, marginBottom: 4 }}>Welcome Back</h2>
        <p style={{ textAlign: 'center', color: C.muted, fontSize: 13, marginBottom: 24 }}>Sign in to continue to your account</p>

        <form onSubmit={handleLogin}>
          {/* Email */}
          <label style={labelStyle}>Email Address</label>
          <div style={inputWrap}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
              <rect x="2" y="4" width="20" height="16" rx="2" stroke={C.muted} strokeWidth="1.8"/>
              <path d="M2 8l10 6 10-6" stroke={C.muted} strokeWidth="1.8"/>
            </svg>
            <input
              style={inputInner}
              type="email" value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="admin@ideator.com"
              required
            />
          </div>

          {/* Password */}
          <label style={labelStyle}>Password</label>
          <div style={inputWrap}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
              <rect x="5" y="11" width="14" height="10" rx="2" stroke={C.muted} strokeWidth="1.8"/>
              <path d="M8 11V7a4 4 0 018 0v4" stroke={C.muted} strokeWidth="1.8"/>
            </svg>
            <input
              style={{ ...inputInner, flex: 1 }}
              type={showPass ? 'text' : 'password'}
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
            />
            <button type="button" onClick={() => setShowPass(!showPass)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: C.muted }}>
              {showPass ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" stroke={C.muted} strokeWidth="1.8" strokeLinecap="round"/><path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" stroke={C.muted} strokeWidth="1.8" strokeLinecap="round"/><line x1="1" y1="1" x2="23" y2="23" stroke={C.muted} strokeWidth="1.8" strokeLinecap="round"/></svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke={C.muted} strokeWidth="1.8"/><circle cx="12" cy="12" r="3" stroke={C.muted} strokeWidth="1.8"/></svg>
              )}
            </button>
          </div>

          {/* Remember + Forgot */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 13, color: C.text }}>
              <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)}
                style={{ accentColor: C.accent, width: 15, height: 15 }} />
              Remember me
            </label>
            <button type="button" style={{ background: 'none', border: 'none', color: C.accent, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
              Forgot Password?
            </button>
          </div>

          {error && <p style={{ color: C.error, fontSize: 13, marginBottom: 12, textAlign: 'center' }}>{error}</p>}

          {/* Login button */}
          <button type="submit" disabled={loading} style={{
            width: '100%', padding: '14px', borderRadius: 12, border: 'none',
            background: C.primary, color: '#fff', fontWeight: 700, fontSize: 15,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            cursor: loading ? 'not-allowed' : 'pointer',
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4" stroke="#fff" strokeWidth="2" strokeLinecap="round"/>
              <polyline points="10 17 15 12 10 7" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <line x1="15" y1="12" x2="3" y2="12" stroke="#fff" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            {loading ? 'Signing in...' : 'Login'}
          </button>
        </form>

        {/* Divider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '18px 0' }}>
          <div style={{ flex: 1, height: 1, background: C.border }} />
          <span style={{ color: C.muted, fontSize: 12 }}>OR</span>
          <div style={{ flex: 1, height: 1, background: C.border }} />
        </div>

        {/* Demo login */}
        <button onClick={demoLogin} style={{
          width: '100%', padding: '13px', borderRadius: 12,
          border: `1.5px solid ${C.accent}`, background: 'transparent',
          color: C.accent, fontWeight: 700, fontSize: 14, cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        }}>
          🚀 Demo Login (no backend needed)
        </button>
      </div>

      {/* Feature icons */}
      <div style={{
        display: 'flex', gap: 0, marginTop: 28, width: '100%', maxWidth: 420,
        position: 'relative', zIndex: 1,
      }}>
        {[
          {
            label: 'QR Scanning', sub: 'Fast & Accurate',
            svg: <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7" height="7" rx="1" stroke={C.accent} strokeWidth="1.8"/><rect x="14" y="3" width="7" height="7" rx="1" stroke={C.accent} strokeWidth="1.8"/><rect x="3" y="14" width="7" height="7" rx="1" stroke={C.accent} strokeWidth="1.8"/><rect x="5" y="5" width="3" height="3" fill={C.accent}/><rect x="16" y="5" width="3" height="3" fill={C.accent}/><rect x="5" y="16" width="3" height="3" fill={C.accent}/><path d="M14 14h2v2h-2zM18 14h3M14 18h2M18 18h3v3M18 21h3" stroke={C.accent} strokeWidth="1.8" strokeLinecap="round"/></svg>,
          },
          {
            label: 'Delegate Management', sub: 'Real-time Tracking',
            svg: <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="7" r="3" stroke={C.accent} strokeWidth="1.8"/><circle cx="17" cy="8" r="2.5" stroke={C.accent} strokeWidth="1.8"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke={C.accent} strokeWidth="1.8" strokeLinecap="round"/><path d="M17 13c2.2.4 4 2.4 4 5" stroke={C.accent} strokeWidth="1.8" strokeLinecap="round"/></svg>,
          },
          {
            label: 'Kit & Coupon', sub: 'Distribution',
            svg: <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><rect x="3" y="8" width="18" height="13" rx="2" stroke={C.accent} strokeWidth="1.8"/><path d="M8 8V6a4 4 0 018 0v2" stroke={C.accent} strokeWidth="1.8" strokeLinecap="round"/><path d="M12 12v5M9.5 14.5h5" stroke={C.accent} strokeWidth="1.8" strokeLinecap="round"/></svg>,
          },
          {
            label: 'Analytics', sub: 'Live Dashboard',
            svg: <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><rect x="3" y="14" width="4" height="7" rx="1" fill={C.accent} opacity=".7"/><rect x="10" y="9" width="4" height="12" rx="1" fill={C.accent} opacity=".85"/><rect x="17" y="4" width="4" height="17" rx="1" fill={C.accent}/></svg>,
          },
        ].map((f, i) => (
          <div key={i} style={{ flex: 1, textAlign: 'center', padding: '12px 4px' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 8 }}>{f.svg}</div>
            <div style={{ color: '#fff', fontSize: 11, fontWeight: 700 }}>{f.label}</div>
            <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 10, marginTop: 2 }}>{f.sub}</div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div style={{ textAlign: 'center', marginTop: 20, position: 'relative', zIndex: 1 }}>
        <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L4 6v6c0 5.5 3.8 10.7 8 12 4.2-1.3 8-6.5 8-12V6L12 2z" stroke="rgba(255,255,255,0.6)" strokeWidth="1.8"/>
          </svg>
          Secure. Reliable. Real-time.
        </div>
        <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: 11, marginTop: 6 }}>
          © 2024 Ideator Control. All rights reserved.
        </div>
      </div>
    </div>
  );
}

const labelStyle: React.CSSProperties = {
  display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 7,
};
const inputWrap: React.CSSProperties = {
  display: 'flex', alignItems: 'center', gap: 10,
  border: '1.5px solid #E2E8F0', borderRadius: 12, padding: '11px 14px',
  marginBottom: 16, background: '#fff',
};
const inputInner: React.CSSProperties = {
  flex: 1, border: 'none', outline: 'none', fontSize: 14, color: '#0A2540', background: 'transparent',
};
