import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { C } from '../theme';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', svg: <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/><rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/><rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/><rect x="14" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/></svg> },
  { to: '/scanner',   label: 'Scanner',   svg: <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="2"/><rect x="15" y="3" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="2"/><rect x="3" y="15" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="2"/><rect x="5" y="5" width="2" height="2" fill="currentColor"/><rect x="17" y="5" width="2" height="2" fill="currentColor"/><rect x="5" y="17" width="2" height="2" fill="currentColor"/></svg> },
  { to: '/delegates', label: 'Delegates', svg: <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="7" r="3" stroke="currentColor" strokeWidth="2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><circle cx="17" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.8"/><path d="M17 14c2.2.4 4 2.4 4 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg> },
  { to: '/kits',      label: 'Kits',      svg: <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="3" y="8" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="2"/><path d="M8 8V6a4 4 0 018 0v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg> },
  { to: '/coupons',   label: 'Coupons',   svg: <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M20 12V6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 000 4v2a2 2 0 002 2h12a2 2 0 002-2v-2a2 2 0 000-4z" stroke="currentColor" strokeWidth="2"/></svg> },
  { to: '/entry',     label: 'Entry',     svg: <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><polyline points="16 17 21 12 16 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><line x1="21" y1="12" x2="9" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg> },
  { to: '/logs',      label: 'Logs',      svg: <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" stroke="currentColor" strokeWidth="2"/><polyline points="14 2 14 8 20 8" stroke="currentColor" strokeWidth="2"/><line x1="8" y1="13" x2="16" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg> },
  { to: '/admin',     label: 'Analytics', svg: <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="3" y="14" width="4" height="7" rx="1" stroke="currentColor" strokeWidth="2"/><rect x="10" y="9" width="4" height="12" rx="1" stroke="currentColor" strokeWidth="2"/><rect x="17" y="4" width="4" height="17" rx="1" stroke="currentColor" strokeWidth="2"/></svg> },
  { to: '/profile',   label: 'Profile',   svg: <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg> },
];

// 5 tabs shown in mobile bottom nav
const mobileTabs = [navItems[0], navItems[1], navItems[2], navItems[4], navItems[8]];

export default function Layout() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const Sidebar = ({ onNav }: { onNav?: () => void }) => (
    <>
      <div style={{ padding: '20px 16px 14px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <img src="/logo.png" alt="Ideator" style={{ width: 120, filter: 'brightness(0) invert(1)', display: 'block' }} />
        <div style={{ color: C.accent, fontSize: 10, marginTop: 4, fontWeight: 600 }}>Control Platform</div>
      </div>
      <nav style={{ flex: 1, padding: '10px 8px', overflowY: 'auto' }}>
        {navItems.map(({ to, label, svg }) => (
          <NavLink key={to} to={to} onClick={onNav} style={({ isActive }) => ({
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '9px 10px', borderRadius: 8, marginBottom: 2,
            color: isActive ? '#fff' : 'rgba(255,255,255,0.45)',
            background: isActive ? C.accent : 'transparent',
            fontWeight: isActive ? 600 : 400, fontSize: 13,
            textDecoration: 'none',
          })}>{svg}{label}</NavLink>
        ))}
      </nav>
      <div style={{ padding: '10px 12px', borderTop: '1px solid rgba(255,255,255,0.07)', margin: '0 8px 8px' }}>
        <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: 10, padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 14 }}>🗓</span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 9, fontWeight: 600 }}>CURRENT EVENT</div>
            <div style={{ color: '#fff', fontSize: 11, fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Tech Summit 2026</div>
          </div>
        </div>
      </div>
      <div style={{ padding: '10px 12px 16px', borderTop: '1px solid rgba(255,255,255,0.07)', cursor: 'pointer' }} onClick={() => { navigate('/profile'); onNav?.(); }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 16, background: C.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: '#fff', fontSize: 13, flexShrink: 0 }}>{user.name?.charAt(0) ?? 'A'}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ color: '#fff', fontSize: 12, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.name ?? 'Admin User'}</div>
            <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 10 }}>Super Admin</div>
          </div>
        </div>
      </div>
      <div style={{ padding: '0 12px 12px', color: 'rgba(255,255,255,0.2)', fontSize: 10, textAlign: 'center' }}>v1.0.0</div>
    </>
  );

  return (
    <>
      <style>{`
        .desktop-only { display: flex !important; }
        .mobile-only  { display: none  !important; }
        @media (max-width: 768px) {
          .desktop-only { display: none  !important; }
          .mobile-only  { display: flex  !important; }
          .page-content { padding-bottom: 68px !important; }
        }
      `}</style>

      <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', fontFamily: 'Inter, sans-serif' }}>

        {/* ── DESKTOP SIDEBAR ── */}
        <aside className="desktop-only" style={{ width: 200, background: C.primary, flexDirection: 'column', flexShrink: 0 }}>
          <Sidebar />
        </aside>

        <main style={{ flex: 1, overflow: 'hidden', background: '#F0F4F8', display: 'flex', flexDirection: 'column' }}>

          {/* Desktop top bar */}
          <div className="desktop-only" style={{
            background: '#fff', borderBottom: '1px solid #E8EDF2',
            padding: '0 28px', height: 56, alignItems: 'center', gap: 16, flexShrink: 0,
          }}>
            <div style={{ flex: 1 }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#F4F7FA', borderRadius: 10, padding: '7px 14px', width: 220 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="8" stroke="#94A3B8" strokeWidth="2"/><path d="M21 21l-4.35-4.35" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round"/></svg>
              <input placeholder="Search anything..." style={{ border: 'none', outline: 'none', background: 'transparent', fontSize: 13, color: '#64748B', width: '100%' }} />
            </div>
            <div style={{ position: 'relative', cursor: 'pointer' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" stroke="#64748B" strokeWidth="2"/><path d="M13.73 21a2 2 0 01-3.46 0" stroke="#64748B" strokeWidth="2" strokeLinecap="round"/></svg>
              <div style={{ position: 'absolute', top: -2, right: -2, width: 8, height: 8, borderRadius: 4, background: C.accent, border: '2px solid #fff' }} />
            </div>
          </div>

          {/* Mobile top header */}
          <div className="mobile-only" style={{
            background: C.primary, padding: '12px 16px',
            alignItems: 'center', justifyContent: 'space-between', flexShrink: 0,
          }}>
            <button onClick={() => setDrawerOpen(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><line x1="3" y1="6" x2="21" y2="6" stroke="#fff" strokeWidth="2" strokeLinecap="round"/><line x1="3" y1="12" x2="21" y2="12" stroke="#fff" strokeWidth="2" strokeLinecap="round"/><line x1="3" y1="18" x2="21" y2="18" stroke="#fff" strokeWidth="2" strokeLinecap="round"/></svg>
            </button>
            <img src="/logo.png" alt="Ideator" style={{ height: 26, filter: 'brightness(0) invert(1)' }} />
            <div style={{ width: 32, height: 32, borderRadius: 16, background: C.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: '#fff', fontSize: 14 }}>{user.name?.charAt(0) ?? 'A'}</div>
          </div>

          {/* Mobile drawer */}
          {drawerOpen && (
            <div style={{ position: 'fixed', inset: 0, zIndex: 300, display: 'flex' }}>
              <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)' }} onClick={() => setDrawerOpen(false)} />
              <div style={{ width: 260, background: C.primary, height: '100%', zIndex: 301, display: 'flex', flexDirection: 'column', position: 'relative' }}>
                <button onClick={() => setDrawerOpen(false)} style={{ position: 'absolute', top: 14, right: 14, background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: 8, width: 30, height: 30, color: '#fff', fontSize: 16, cursor: 'pointer' }}>✕</button>
                <Sidebar onNav={() => setDrawerOpen(false)} />
              </div>
            </div>
          )}

          {/* Page content */}
          <div className="page-content" style={{ flex: 1, overflowY: 'auto' }}>
            <Outlet />
          </div>

          {/* Desktop status bar */}
          <div className="desktop-only" style={{
            background: '#fff', borderTop: '1px solid #E8EDF2',
            padding: '8px 28px', alignItems: 'center', gap: 24, flexShrink: 0,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#64748B' }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M12 2L4 6v6c0 5.5 3.8 10.7 8 12 4.2-1.3 8-6.5 8-12V6L12 2z" stroke={C.success} strokeWidth="2"/></svg>
              System Status: <span style={{ color: C.success, fontWeight: 600, marginLeft: 4 }}>All Systems Operational</span>
            </div>
            <div style={{ fontSize: 12, color: '#64748B' }}>⟳ Last Sync: <span style={{ fontWeight: 600 }}>Just now</span></div>
            <div style={{ marginLeft: 'auto', fontSize: 12, color: '#94A3B8' }}>🔒 Secure. Reliable. Real-time.</div>
          </div>

          {/* Mobile bottom nav */}
          <div className="mobile-only" style={{
            position: 'fixed', bottom: 0, left: 0, right: 0,
            background: C.primary, borderTop: '1px solid rgba(255,255,255,0.08)',
            zIndex: 100, alignItems: 'center', justifyContent: 'space-around',
            paddingBottom: 'env(safe-area-inset-bottom, 0px)',
          }}>
            {mobileTabs.map(({ to, label, svg }) => (
              <NavLink key={to} to={to} style={({ isActive }) => ({
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
                padding: '10px 8px', color: isActive ? C.accent : 'rgba(255,255,255,0.4)',
                textDecoration: 'none', flex: 1,
              })}>
                {svg}
                <span style={{ fontSize: 10, fontWeight: 600 }}>{label}</span>
              </NavLink>
            ))}
          </div>

        </main>
      </div>
    </>
  );
}
