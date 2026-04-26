import React from 'react';
import { useNavigate } from 'react-router-dom';
import { C } from '../theme';

export default function Profile() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div style={{ padding: 32, maxWidth: 480 }}>
      <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 24 }}>Profile</h1>

      {/* User card */}
      <div style={{
        background: C.primary, borderRadius: 20, padding: 28,
        display: 'flex', alignItems: 'center', gap: 20, marginBottom: 20,
      }}>
        <div style={{
          width: 64, height: 64, borderRadius: 32, background: C.accent,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 26, fontWeight: 800, color: '#fff',
        }}>{user.name?.charAt(0) ?? 'U'}</div>
        <div>
          <div style={{ color: '#fff', fontSize: 18, fontWeight: 700 }}>{user.name ?? 'Staff Member'}</div>
          <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13 }}>{user.email}</div>
          <span style={{
            background: C.accent + '30', color: C.accent, borderRadius: 20,
            padding: '3px 12px', fontSize: 11, fontWeight: 700, marginTop: 6, display: 'inline-block', letterSpacing: 1,
          }}>{(user.role ?? 'staff').toUpperCase()}</span>
        </div>
      </div>

      {/* Event */}
      <div style={{ background: C.card, borderRadius: 14, padding: 16, marginBottom: 12, boxShadow: '0 2px 6px rgba(0,0,0,0.05)' }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: C.muted, marginBottom: 8, letterSpacing: 0.5 }}>ASSIGNED EVENT</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span>📅</span>
          <span style={{ fontWeight: 600 }}>Tech Summit 2026</span>
        </div>
      </div>

      {/* Menu items */}
      {[
        { icon: '🔒', label: 'Change Password', color: C.accent, onClick: () => alert('Coming soon') },
        { icon: '❓', label: 'Help & Support',  color: C.warning, onClick: () => alert('Coming soon') },
        ...(user.role === 'admin' ? [{ icon: '⚙️', label: 'Admin Panel', color: C.purple, onClick: () => navigate('/admin') }] : []),
        { icon: '🚪', label: 'Logout', color: C.error, onClick: logout },
      ].map(item => (
        <button key={item.label} onClick={item.onClick} style={{
          width: '100%', display: 'flex', alignItems: 'center', gap: 12,
          background: C.card, border: 'none', borderRadius: 12, padding: '14px 16px',
          marginBottom: 8, cursor: 'pointer', textAlign: 'left',
          boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
        }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: item.color + '15', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
          }}>{item.icon}</div>
          <span style={{ flex: 1, fontWeight: 600, fontSize: 14, color: item.color }}>{item.label}</span>
          <span style={{ color: C.muted }}>›</span>
        </button>
      ))}
    </div>
  );
}
