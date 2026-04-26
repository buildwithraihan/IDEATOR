import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getDashboardStats } from '../api';
import { C } from '../theme';

const mockStats = { total_delegates: 450, registered: 312, entry_scans: 289, kits_distributed: 275, coupons_redeemed: 198 };

const statCards = (s: typeof mockStats) => [
  { label: 'Total Delegates',  value: s.total_delegates,  sub: '100% of total',          color: C.accent,   icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="7" r="3" stroke={C.accent} strokeWidth="2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke={C.accent} strokeWidth="2" strokeLinecap="round"/><circle cx="17" cy="8" r="2.5" stroke={C.accent} strokeWidth="1.8"/><path d="M17 14c2.2.4 4 2.4 4 5" stroke={C.accent} strokeWidth="1.8" strokeLinecap="round"/></svg>, bg: '#EEF4FF' },
  { label: 'Registered',       value: s.registered,       sub: `${Math.round(s.registered/s.total_delegates*100)}% of total`, color: C.success, icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke={C.success} strokeWidth="2"/><path d="M8 12l3 3 5-5" stroke={C.success} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>, bg: '#EDFAF3' },
  { label: 'Entry Scans',      value: s.entry_scans,      sub: `${Math.round(s.entry_scans/s.total_delegates*100)}% of total`,  color: C.warning, icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke={C.warning} strokeWidth="2"/><path d="M21 21l-4-4" stroke={C.warning} strokeWidth="2" strokeLinecap="round"/></svg>, bg: '#FFF8EC' },
  { label: 'Kits Distributed', value: s.kits_distributed, sub: `${Math.round(s.kits_distributed/s.total_delegates*100)}% of total`, color: C.purple, icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="3" y="8" width="18" height="13" rx="2" stroke={C.purple} strokeWidth="2"/><path d="M8 8V6a4 4 0 018 0v2" stroke={C.purple} strokeWidth="2" strokeLinecap="round"/></svg>, bg: '#F3EEFF' },
  { label: 'Coupons Redeemed', value: s.coupons_redeemed, sub: `${Math.round(s.coupons_redeemed/s.total_delegates*100)}% of total`, color: C.pink,   icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M3 11l19-9-9 19-2-8-8-2z" stroke={C.pink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>, bg: '#FFF0F6' },
];

const quickActions = [
  { label: 'Scan QR',    sub: 'Scan delegate QR',   to: '/scanner',   color: C.accent,   bg: '#EEF4FF', icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="6" height="6" rx="1" stroke={C.accent} strokeWidth="2"/><rect x="15" y="3" width="6" height="6" rx="1" stroke={C.accent} strokeWidth="2"/><rect x="3" y="15" width="6" height="6" rx="1" stroke={C.accent} strokeWidth="2"/><rect x="5" y="5" width="2" height="2" fill={C.accent}/><rect x="17" y="5" width="2" height="2" fill={C.accent}/><rect x="5" y="17" width="2" height="2" fill={C.accent}/><path d="M15 15h2v2h-2zM19 15v2h2M15 19h2M19 19v2h2" stroke={C.accent} strokeWidth="1.5" strokeLinecap="round"/></svg> },
  { label: 'Search',     sub: 'Search delegate',    to: '/delegates', color: C.success,  bg: '#EDFAF3', icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke={C.success} strokeWidth="2"/><path d="M21 21l-4-4" stroke={C.success} strokeWidth="2" strokeLinecap="round"/></svg> },
  { label: 'Delegates',  sub: 'View all delegates', to: '/delegates', color: C.purple,   bg: '#F3EEFF', icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="7" r="3" stroke={C.purple} strokeWidth="2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke={C.purple} strokeWidth="2" strokeLinecap="round"/><circle cx="17" cy="8" r="2.5" stroke={C.purple} strokeWidth="1.8"/><path d="M17 14c2.2.4 4 2.4 4 5" stroke={C.purple} strokeWidth="1.8" strokeLinecap="round"/></svg> },
  { label: 'Kits',       sub: 'Kit distribution',   to: '/kits',      color: C.warning,  bg: '#FFF8EC', icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><rect x="3" y="8" width="18" height="13" rx="2" stroke={C.warning} strokeWidth="2"/><path d="M8 8V6a4 4 0 018 0v2" stroke={C.warning} strokeWidth="2" strokeLinecap="round"/></svg> },
  { label: 'Coupons',    sub: 'Redeem coupons',     to: '/coupons',   color: C.pink,     bg: '#FFF0F6', icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M3 11l19-9-9 19-2-8-8-2z" stroke={C.pink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg> },
  { label: 'Entry Access', sub: 'Access control',   to: '/entry',     color: '#10B981',  bg: '#ECFDF5', icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" stroke="#10B981" strokeWidth="2" strokeLinecap="round"/><polyline points="16 17 21 12 16 7" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><line x1="21" y1="12" x2="9" y2="12" stroke="#10B981" strokeWidth="2" strokeLinecap="round"/></svg> },
  { label: 'Analytics',  sub: 'View analytics',     to: '/admin',     color: C.accent,   bg: '#EEF4FF', icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><rect x="3" y="14" width="4" height="7" rx="1" fill={C.accent} opacity=".7"/><rect x="10" y="9" width="4" height="12" rx="1" fill={C.accent} opacity=".85"/><rect x="17" y="4" width="4" height="17" rx="1" fill={C.accent}/></svg> },
  { label: 'Logs',       sub: 'Activity logs',      to: '/logs',      color: '#F59E0B',  bg: '#FFFBEB', icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" stroke="#F59E0B" strokeWidth="2"/><polyline points="14 2 14 8 20 8" stroke="#F59E0B" strokeWidth="2"/><line x1="8" y1="13" x2="16" y2="13" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round"/><line x1="8" y1="17" x2="12" y2="17" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round"/></svg> },
];

const recentActivity = [
  { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke={C.success} strokeWidth="2"/><path d="M8 12l3 3 5-5" stroke={C.success} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>, bg: '#EDFAF3', name: 'Rahul Sharma — Registered',      sub: 'Registration successful',       time: '2 min ago' },
  { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke={C.accent} strokeWidth="2"/><path d="M21 21l-4-4" stroke={C.accent} strokeWidth="2" strokeLinecap="round"/></svg>, bg: '#EEF4FF', name: 'Priya Mehta — Entry Granted',       sub: 'Access granted at Main Hall',   time: '5 min ago' },
  { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="3" y="8" width="18" height="13" rx="2" stroke={C.warning} strokeWidth="2"/><path d="M8 8V6a4 4 0 018 0v2" stroke={C.warning} strokeWidth="2" strokeLinecap="round"/></svg>, bg: '#FFF8EC', name: 'Amit Kumar — Kit Distributed',     sub: 'Welcome kit handed over',       time: '8 min ago' },
  { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M3 11l19-9-9 19-2-8-8-2z" stroke={C.pink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>, bg: '#FFF0F6', name: 'Sneha Patel — Lunch Redeemed',    sub: 'Lunch coupon redeemed',         time: '12 min ago' },
  { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" stroke="#10B981" strokeWidth="2" strokeLinecap="round"/><polyline points="16 17 21 12 16 7" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><line x1="21" y1="12" x2="9" y2="12" stroke="#10B981" strokeWidth="2" strokeLinecap="round"/></svg>, bg: '#ECFDF5', name: 'Vikram Singh — Entry Granted',     sub: 'Access granted at Main Hall',   time: '15 min ago' },
];

const topStats = [
  { label: 'New Registrations', value: 28,  sub: 'Today', color: C.accent,  icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="7" r="3" stroke={C.accent} strokeWidth="2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke={C.accent} strokeWidth="2" strokeLinecap="round"/></svg> },
  { label: 'Entries Today',     value: 186, sub: 'Today', color: C.success, icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" stroke={C.success} strokeWidth="2" strokeLinecap="round"/><polyline points="16 17 21 12 16 7" stroke={C.success} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><line x1="21" y1="12" x2="9" y2="12" stroke={C.success} strokeWidth="2" strokeLinecap="round"/></svg> },
  { label: 'Kits Today',        value: 142, sub: 'Today', color: C.warning, icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="3" y="8" width="18" height="13" rx="2" stroke={C.warning} strokeWidth="2"/><path d="M8 8V6a4 4 0 018 0v2" stroke={C.warning} strokeWidth="2" strokeLinecap="round"/></svg> },
  { label: 'Coupons Today',     value: 96,  sub: 'Today', color: C.pink,    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M3 11l19-9-9 19-2-8-8-2z" stroke={C.pink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg> },
];

// Simple sparkline chart using SVG
function OverviewChart() {
  const points = [0,20,45,80,120,180,234,260,290,310,320,330,340,350,360,370,375,380,385,388,390,392,394,395];
  const max = 400;
  const w = 560, h = 120;
  const pts = points.map((v, i) => `${(i / (points.length - 1)) * w},${h - (v / max) * h}`).join(' ');
  const area = `0,${h} ${pts} ${w},${h}`;

  return (
    <div style={{ position: 'relative' }}>
      {/* Tooltip */}
      <div style={{
        position: 'absolute', top: 8, left: '50%', transform: 'translateX(-50%)',
        background: C.primary, color: '#fff', borderRadius: 8, padding: '6px 12px',
        fontSize: 12, fontWeight: 600, pointerEvents: 'none', whiteSpace: 'nowrap',
      }}>
        12:00 PM · Scans: 234
      </div>
      <svg width="100%" viewBox={`0 0 ${w} ${h + 20}`} preserveAspectRatio="none" style={{ display: 'block' }}>
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={C.accent} stopOpacity="0.3"/>
            <stop offset="100%" stopColor={C.accent} stopOpacity="0.02"/>
          </linearGradient>
        </defs>
        <polygon points={area} fill="url(#areaGrad)"/>
        <polyline points={pts} fill="none" stroke={C.accent} strokeWidth="2.5" strokeLinejoin="round"/>
        {/* X axis labels */}
        {['00:00','04:00','08:00','12:00','16:00','20:00','23:59'].map((t, i) => (
          <text key={t} x={(i / 6) * w} y={h + 16} fontSize="9" fill="#94A3B8" textAnchor="middle">{t}</text>
        ))}
        {/* Y axis labels */}
        {[0,100,200,300,400].map((v) => (
          <text key={v} x={-4} y={h - (v / max) * h + 4} fontSize="9" fill="#94A3B8" textAnchor="end">{v}</text>
        ))}
      </svg>
    </div>
  );
}

export default function Dashboard() {
  const [stats, setStats] = useState(mockStats);
  const navigate = useNavigate();

  useEffect(() => {
    getDashboardStats().then(r => setStats(r.data)).catch(() => {});
  }, []);

  const cards = statCards(stats);

  return (
    <div style={{ padding: '16px' }}>
      {/* Header */}
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 20, fontWeight: 800, color: C.text, margin: 0 }}>Event Dashboard</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 4 }}>
          <span style={{ color: C.muted, fontSize: 13 }}>Tech Summit 2026</span>
          <span style={{ background: '#EDFAF3', color: C.success, borderRadius: 20, padding: '2px 10px', fontSize: 11, fontWeight: 700 }}>● Live</span>
        </div>
      </div>

      {/* Stat cards — horizontal scroll on mobile */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, overflowX: 'auto', paddingBottom: 4 }}>
        {cards.map((c) => (
          <div key={c.label} style={{
            background: '#fff', borderRadius: 14, padding: '14px 16px',
            minWidth: 140, flexShrink: 0,
            boxShadow: '0 1px 6px rgba(0,0,0,0.06)',
            borderBottom: `3px solid ${c.color}`,
          }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: c.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 10 }}>{c.icon}</div>
            <div style={{ color: C.muted, fontSize: 10, fontWeight: 600, marginBottom: 2 }}>{c.label}</div>
            <div style={{ fontSize: 26, fontWeight: 800, color: C.text, lineHeight: 1 }}>{c.value}</div>
            <div style={{ fontSize: 10, color: C.muted, marginTop: 4 }}>{c.sub}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div style={{ background: '#fff', borderRadius: 14, padding: 16, marginBottom: 16, boxShadow: '0 1px 6px rgba(0,0,0,0.06)' }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 14, color: C.text }}>Quick Actions</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
          {quickActions.map(a => (
            <button key={a.label} onClick={() => navigate(a.to)} style={{
              background: a.bg, border: 'none', borderRadius: 12, padding: '12px 6px',
              cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
            }}>
              {a.icon}
              <span style={{ fontSize: 10, fontWeight: 700, color: C.text, textAlign: 'center' }}>{a.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div style={{ background: '#fff', borderRadius: 14, padding: 16, marginBottom: 16, boxShadow: '0 1px 6px rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: C.text, margin: 0 }}>Recent Activity</h3>
          <button style={{ background: 'none', border: 'none', color: C.accent, fontSize: 12, fontWeight: 600, cursor: 'pointer' }} onClick={() => navigate('/logs')}>View all</button>
        </div>
        {recentActivity.map((a, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, paddingBottom: 10, marginBottom: 10, borderBottom: i < recentActivity.length - 1 ? `1px solid ${C.border}` : 'none' }}>
            <div style={{ width: 30, height: 30, borderRadius: 8, background: a.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{a.icon}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: C.text }}>{a.name}</div>
              <div style={{ fontSize: 11, color: C.muted, marginTop: 1 }}>{a.sub}</div>
            </div>
            <span style={{ fontSize: 10, color: C.muted, flexShrink: 0 }}>{a.time}</span>
          </div>
        ))}
      </div>

      {/* Overview chart */}
      <div style={{ background: '#fff', borderRadius: 14, padding: 16, marginBottom: 16, boxShadow: '0 1px 6px rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: C.text, margin: 0 }}>Overview</h3>
          <select style={{ border: `1px solid ${C.border}`, borderRadius: 8, padding: '4px 8px', fontSize: 12, color: C.text, outline: 'none' }}>
            <option>Today</option><option>This Week</option>
          </select>
        </div>
        <OverviewChart />
      </div>

      {/* Top Stats */}
      <div style={{ background: '#fff', borderRadius: 14, padding: 16, marginBottom: 16, boxShadow: '0 1px 6px rgba(0,0,0,0.06)' }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 14 }}>Top Stats</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {topStats.map(s => (
            <div key={s.label} style={{ background: '#F8FAFC', borderRadius: 12, padding: '12px' }}>
              <div style={{ marginBottom: 6 }}>{s.icon}</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: C.text }}>{s.value}</div>
              <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{s.label}</div>
              <div style={{ fontSize: 10, color: s.color, fontWeight: 600, marginTop: 2 }}>{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
