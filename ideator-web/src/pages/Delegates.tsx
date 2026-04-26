import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getDelegates } from '../api';
import { C } from '../theme';

const mockDelegates = [
  { id: '1', name: 'Rahul Sharma',  email: 'rahul@example.com',  phone: '+91 98765 43210', ticket_type: 'VIP',     registration_status: true,  entry_status: true,  kit_received: true,  lunch_used: true,  dinner_used: false },
  { id: '2', name: 'Priya Mehta',   email: 'priya@example.com',  phone: '+91 87654 32109', ticket_type: 'General', registration_status: true,  entry_status: false, kit_received: false, lunch_used: false, dinner_used: false },
  { id: '3', name: 'Amit Kumar',    email: 'amit@example.com',   phone: '+91 76543 21098', ticket_type: 'Speaker', registration_status: false, entry_status: false, kit_received: false, lunch_used: false, dinner_used: false },
  { id: '4', name: 'Sneha Patel',   email: 'sneha@example.com',  phone: '+91 65432 10987', ticket_type: 'General', registration_status: true,  entry_status: true,  kit_received: true,  lunch_used: true,  dinner_used: true  },
  { id: '5', name: 'Vikram Singh',  email: 'vikram@example.com', phone: '+91 54321 09876', ticket_type: 'VIP',     registration_status: true,  entry_status: true,  kit_received: false, lunch_used: false, dinner_used: false },
];

export default function Delegates() {
  const [search, setSearch] = useState('');
  const [delegates, setDelegates] = useState(mockDelegates);
  const navigate = useNavigate();

  useEffect(() => {
    getDelegates(search || undefined)
      .then(r => setDelegates(r.data))
      .catch(() => {
        const q = search.toLowerCase();
        setDelegates(q
          ? mockDelegates.filter(d =>
              d.name.toLowerCase().includes(q) ||
              d.email.toLowerCase().includes(q) ||
              d.phone.includes(q))
          : mockDelegates);
      });
  }, [search]);

  return (
    <div style={{ padding: 32 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800 }}>Delegates</h1>
          <p style={{ color: C.muted, fontSize: 14, marginTop: 4 }}>{delegates.length} total</p>
        </div>
      </div>

      {/* Search */}
      <div style={{
        background: C.card, borderRadius: 12, padding: '10px 16px',
        display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20,
        boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
      }}>
        <span style={{ fontSize: 16 }}>🔍</span>
        <input
          style={{ flex: 1, border: 'none', outline: 'none', fontSize: 14, background: 'transparent' }}
          placeholder="Search by name, email or phone..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <div style={{ background: C.card, borderRadius: 16, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: C.primary }}>
              {['Name', 'Email', 'Phone', 'Ticket', 'Registered', 'Entry', 'Kit', 'Lunch', 'Dinner'].map(h => (
                <th key={h} style={{ padding: '12px 16px', color: 'rgba(255,255,255,0.7)', fontSize: 12, fontWeight: 600, textAlign: 'left' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {delegates.map((d, i) => (
              <tr key={d.id}
                onClick={() => navigate(`/delegates/${d.id}`, { state: { delegate: d } })}
                style={{
                  cursor: 'pointer', borderBottom: `1px solid ${C.border}`,
                  background: i % 2 === 0 ? '#fff' : '#FAFBFC',
                  transition: 'background 0.1s',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = C.accent + '10')}
                onMouseLeave={e => (e.currentTarget.style.background = i % 2 === 0 ? '#fff' : '#FAFBFC')}
              >
                <td style={td}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                      width: 34, height: 34, borderRadius: 17, background: C.primary,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: '#fff', fontWeight: 700, fontSize: 14, flexShrink: 0,
                    }}>{d.name.charAt(0)}</div>
                    <span style={{ fontWeight: 600 }}>{d.name}</span>
                  </div>
                </td>
                <td style={td}>{d.email}</td>
                <td style={td}>{d.phone}</td>
                <td style={td}><Chip label={d.ticket_type} color={C.accent} /></td>
                <td style={td}><Bool v={d.registration_status} /></td>
                <td style={td}><Bool v={d.entry_status} /></td>
                <td style={td}><Bool v={d.kit_received} /></td>
                <td style={td}><Bool v={d.lunch_used} /></td>
                <td style={td}><Bool v={d.dinner_used} /></td>
              </tr>
            ))}
          </tbody>
        </table>
        {delegates.length === 0 && (
          <div style={{ padding: 40, textAlign: 'center', color: C.muted }}>No delegates found</div>
        )}
      </div>
    </div>
  );
}

const td: React.CSSProperties = { padding: '12px 16px', fontSize: 13 };

function Chip({ label, color }: { label: string; color: string }) {
  return (
    <span style={{
      background: color + '20', color, borderRadius: 20,
      padding: '3px 10px', fontSize: 11, fontWeight: 600,
    }}>{label}</span>
  );
}

function Bool({ v }: { v: boolean }) {
  return <span style={{ color: v ? C.success : C.error, fontSize: 16 }}>{v ? '✓' : '✗'}</span>;
}
