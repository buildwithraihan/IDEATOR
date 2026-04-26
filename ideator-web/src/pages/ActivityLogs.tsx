import React, { useState, useEffect } from 'react';
import { getActivityLogs } from '../api';
import { C } from '../theme';

const mockLogs = [
  { id: '1', type: 'registration', delegate_name: 'Rahul Sharma',  staff: 'Staff A', timestamp: '10:32 AM', message: 'Registered successfully' },
  { id: '2', type: 'entry',        delegate_name: 'Priya Mehta',   staff: 'Staff B', timestamp: '10:35 AM', message: 'Entry granted' },
  { id: '3', type: 'kit',          delegate_name: 'Amit Kumar',    staff: 'Staff A', timestamp: '10:40 AM', message: 'Kit distributed' },
  { id: '4', type: 'lunch',        delegate_name: 'Sneha Patel',   staff: 'Staff C', timestamp: '01:15 PM', message: 'Lunch redeemed' },
  { id: '5', type: 'dinner',       delegate_name: 'Vikram Singh',  staff: 'Staff B', timestamp: '07:30 PM', message: 'Dinner redeemed' },
  { id: '6', type: 'registration', delegate_name: 'Neha Gupta',    staff: 'Staff A', timestamp: '09:10 AM', message: 'Registered successfully' },
  { id: '7', type: 'entry',        delegate_name: 'Rohan Das',     staff: 'Staff C', timestamp: '09:45 AM', message: 'Entry granted' },
];

const typeConfig: Record<string, { icon: string; color: string }> = {
  registration: { icon: '👤', color: C.success },
  entry:        { icon: '🔍', color: C.accent },
  kit:          { icon: '🎒', color: C.purple },
  lunch:        { icon: '🍽️', color: C.warning },
  dinner:       { icon: '🌙', color: C.pink },
};

const FILTERS = ['All', 'Registration', 'Entry', 'Kit', 'Lunch', 'Dinner'];

export default function ActivityLogs() {
  const [logs, setLogs] = useState(mockLogs);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    getActivityLogs().then(r => setLogs(r.data)).catch(() => {});
  }, []);

  const filtered = filter === 'All' ? logs : logs.filter(l => l.type === filter.toLowerCase());

  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 4 }}>Activity Logs</h1>
      <p style={{ color: C.muted, fontSize: 14, marginBottom: 24 }}>Real-time event activity</p>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
        {FILTERS.map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            padding: '7px 16px', borderRadius: 20, border: 'none', cursor: 'pointer',
            background: filter === f ? C.primary : C.card,
            color: filter === f ? '#fff' : C.muted,
            fontWeight: 600, fontSize: 13,
            boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
          }}>{f}</button>
        ))}
      </div>

      {/* Logs */}
      <div style={{ background: C.card, borderRadius: 16, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
        {filtered.length === 0 && (
          <div style={{ padding: 40, textAlign: 'center', color: C.muted }}>No activity found</div>
        )}
        {filtered.map((log, i) => {
          const meta = typeConfig[log.type] || { icon: '•', color: C.muted };
          return (
            <div key={log.id} style={{
              display: 'flex', alignItems: 'center', gap: 14, padding: '14px 20px',
              borderBottom: i < filtered.length - 1 ? `1px solid ${C.border}` : 'none',
            }}>
              <div style={{
                width: 38, height: 38, borderRadius: 10, flexShrink: 0,
                background: meta.color + '20', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
              }}>{meta.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{log.delegate_name}</div>
                <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>{log.message} · by {log.staff}</div>
              </div>
              <span style={{
                background: meta.color + '15', color: meta.color,
                borderRadius: 20, padding: '3px 10px', fontSize: 11, fontWeight: 600,
              }}>{log.type}</span>
              <span style={{ fontSize: 12, color: C.muted, minWidth: 70, textAlign: 'right' }}>{log.timestamp}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
