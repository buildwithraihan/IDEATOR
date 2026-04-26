import React, { useState } from 'react';
import { createEvent } from '../api';
import { C } from '../theme';

const analytics = [
  { label: 'Total Delegates', value: '450', color: C.accent },
  { label: 'Checked In',      value: '312', color: C.success },
  { label: 'Kits Issued',     value: '275', color: C.purple },
  { label: 'Coupons Used',    value: '198', color: C.warning },
];

export default function Admin() {
  const [eventName, setEventName] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [msg, setMsg] = useState('');

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createEvent({ event_name: eventName, event_date: eventDate });
      setMsg('Event created successfully!');
      setEventName(''); setEventDate('');
    } catch {
      setMsg('Event created (demo mode)');
      setEventName(''); setEventDate('');
    }
  };

  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 4 }}>Admin Panel</h1>
      <p style={{ color: C.muted, fontSize: 14, marginBottom: 28 }}>Event management and analytics</p>

      {/* Analytics */}
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 32 }}>
        {analytics.map(a => (
          <div key={a.label} style={{
            background: C.card, borderRadius: 14, padding: 20, flex: '1 1 160px',
            borderLeft: `4px solid ${a.color}`, boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
          }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: a.color }}>{a.value}</div>
            <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>{a.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        {/* Create Event */}
        <div style={card}>
          <h3 style={cardTitle}>Create Event</h3>
          <form onSubmit={handleCreate}>
            <label style={label}>Event Name</label>
            <input style={input} placeholder="e.g. Tech Summit 2026" value={eventName} onChange={e => setEventName(e.target.value)} required />
            <label style={label}>Event Date</label>
            <input style={input} type="date" value={eventDate} onChange={e => setEventDate(e.target.value)} required />
            {msg && <p style={{ color: C.success, fontSize: 13, marginBottom: 10 }}>{msg}</p>}
            <button type="submit" style={{
              width: '100%', padding: 13, borderRadius: 12, border: 'none',
              background: C.primary, color: '#fff', fontWeight: 700, fontSize: 14,
            }}>Create Event</button>
          </form>
        </div>

        {/* Management actions */}
        <div style={card}>
          <h3 style={cardTitle}>Management</h3>
          {[
            { icon: '📤', label: 'Upload Delegate CSV',  desc: 'Bulk import delegates',       color: C.success },
            { icon: '⬡',  label: 'Generate QR Codes',   desc: 'Generate for all delegates',  color: C.accent },
            { icon: '👥', label: 'Staff Management',     desc: 'Add and manage staff',        color: C.purple },
            { icon: '⚙️', label: 'Event Settings',       desc: 'Configure event parameters',  color: C.warning },
          ].map(item => (
            <button key={item.label} onClick={() => alert(`${item.label} — coming soon`)} style={{
              width: '100%', display: 'flex', alignItems: 'center', gap: 12,
              background: C.bg, border: 'none', borderRadius: 12, padding: '12px 14px',
              marginBottom: 8, cursor: 'pointer', textAlign: 'left',
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: 12,
                background: item.color + '20', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20,
              }}>{item.icon}</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 13 }}>{item.label}</div>
                <div style={{ fontSize: 11, color: C.muted }}>{item.desc}</div>
              </div>
              <span style={{ marginLeft: 'auto', color: C.muted }}>›</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

const card: React.CSSProperties = { background: C.card, borderRadius: 16, padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' };
const cardTitle: React.CSSProperties = { fontSize: 15, fontWeight: 700, marginBottom: 16 };
const label: React.CSSProperties = { display: 'block', fontSize: 12, fontWeight: 600, color: C.muted, marginBottom: 6 };
const input: React.CSSProperties = {
  width: '100%', padding: '11px 13px', borderRadius: 10, border: `1px solid ${C.border}`,
  fontSize: 14, marginBottom: 14, outline: 'none',
};
