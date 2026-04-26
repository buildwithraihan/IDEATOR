import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { C } from '../theme';
import QRScanModal from '../components/QRScanModal';
import { getDelegateByQR, grantEntry } from '../api';

const mockDelegates = [
  { id: '1', name: 'Rahul Sharma',  ticket_type: 'VIP',     entry_status: true,  time: '09:02 AM' },
  { id: '2', name: 'Priya Mehta',   ticket_type: 'General', entry_status: false, time: null },
  { id: '3', name: 'Amit Kumar',    ticket_type: 'Speaker', entry_status: true,  time: '09:45 AM' },
  { id: '4', name: 'Sneha Patel',   ticket_type: 'General', entry_status: true,  time: '10:10 AM' },
  { id: '5', name: 'Vikram Singh',  ticket_type: 'VIP',     entry_status: false, time: null },
  { id: '6', name: 'Neha Gupta',    ticket_type: 'General', entry_status: false, time: null },
];

export default function Entry() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'granted' | 'pending'>('all');
  const [showQR, setShowQR] = useState(false);
  const navigate = useNavigate();

  const handleQRScan = async (code: string) => {
    const res = await getDelegateByQR(code);
    const delegate = res.data;
    if (delegate.entry_status) throw { response: { data: { message: 'Entry already granted for ' + delegate.name } } };
    await grantEntry(delegate.id);
    return { name: delegate.name, message: '✓ Access granted' };
  };

  const filtered = mockDelegates.filter(d => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' ? true : filter === 'granted' ? d.entry_status : !d.entry_status;
    return matchSearch && matchFilter;
  });

  const granted = mockDelegates.filter(d => d.entry_status).length;

  return (
    <div style={{ padding: '24px 28px' }}>
      <h1 style={{ fontSize: 22, fontWeight: 800, color: C.text, marginBottom: 4 }}>Entry Access Control</h1>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <p style={{ color: C.muted, fontSize: 13, margin: 0 }}>Monitor and manage delegate entry at the gate</p>
        <button onClick={() => setShowQR(true)} style={{
          display: 'flex', alignItems: 'center', gap: 8, background: C.success + '15',
          border: `1.5px solid ${C.success}`, borderRadius: 10, padding: '8px 16px',
          color: C.success, fontWeight: 700, fontSize: 13, cursor: 'pointer',
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="6" height="6" rx="1" stroke={C.success} strokeWidth="2"/><rect x="15" y="3" width="6" height="6" rx="1" stroke={C.success} strokeWidth="2"/><rect x="3" y="15" width="6" height="6" rx="1" stroke={C.success} strokeWidth="2"/><rect x="5" y="5" width="2" height="2" fill={C.success}/><rect x="17" y="5" width="2" height="2" fill={C.success}/><rect x="5" y="17" width="2" height="2" fill={C.success}/></svg>
          Scan QR to Grant Entry
        </button>
      </div>

      {showQR && (
        <QRScanModal
          title="Scan QR — Entry Access"
          onScan={handleQRScan}
          onClose={() => setShowQR(false)}
        />
      )}

      {/* Summary */}
      <div style={{ display: 'flex', gap: 14, marginBottom: 24 }}>
        {[
          { label: 'Total Delegates', value: mockDelegates.length, color: C.accent,   bg: '#EEF4FF' },
          { label: 'Entry Granted',   value: granted,              color: C.success,  bg: '#EDFAF3' },
          { label: 'Not Entered',     value: mockDelegates.length - granted, color: C.error, bg: '#FFF1F1' },
        ].map(s => (
          <div key={s.label} style={{ background: '#fff', borderRadius: 14, padding: '16px 20px', flex: 1, boxShadow: '0 1px 6px rgba(0,0,0,0.06)', borderLeft: `4px solid ${s.color}` }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters + Search */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 16, alignItems: 'center' }}>
        <div style={{ display: 'flex', background: '#fff', borderRadius: 10, overflow: 'hidden', border: `1px solid ${C.border}` }}>
          {(['all', 'granted', 'pending'] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: '8px 16px', border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 600,
              background: filter === f ? C.primary : 'transparent',
              color: filter === f ? '#fff' : C.muted,
              textTransform: 'capitalize',
            }}>{f}</button>
          ))}
        </div>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 8, background: '#fff', borderRadius: 10, padding: '8px 14px', border: `1px solid ${C.border}` }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="8" stroke="#94A3B8" strokeWidth="2"/><path d="M21 21l-4.35-4.35" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round"/></svg>
          <input placeholder="Search delegate..." value={search} onChange={e => setSearch(e.target.value)}
            style={{ border: 'none', outline: 'none', fontSize: 13, color: C.text, background: 'transparent', width: '100%' }} />
        </div>
      </div>

      {/* Table */}
      <div style={{ background: '#fff', borderRadius: 14, overflow: 'hidden', boxShadow: '0 1px 6px rgba(0,0,0,0.06)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#F8FAFC' }}>
              {['Delegate', 'Ticket Type', 'Entry Status', 'Time', 'Action'].map(h => (
                <th key={h} style={{ padding: '12px 16px', color: C.muted, fontSize: 11, fontWeight: 700, textAlign: 'left', letterSpacing: 0.5 }}>{h.toUpperCase()}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(d => (
              <tr key={d.id} style={{ borderTop: `1px solid ${C.border}` }}>
                <td style={{ padding: '12px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 34, height: 34, borderRadius: 17, background: C.primary, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 13 }}>{d.name.charAt(0)}</div>
                    <span style={{ fontWeight: 600, fontSize: 13 }}>{d.name}</span>
                  </div>
                </td>
                <td style={{ padding: '12px 16px' }}>
                  <span style={{ background: C.accent + '15', color: C.accent, borderRadius: 20, padding: '3px 10px', fontSize: 11, fontWeight: 600 }}>{d.ticket_type}</span>
                </td>
                <td style={{ padding: '12px 16px' }}>
                  <span style={{ background: d.entry_status ? C.success + '15' : C.error + '12', color: d.entry_status ? C.success : C.error, borderRadius: 20, padding: '4px 12px', fontSize: 11, fontWeight: 700 }}>
                    {d.entry_status ? '✓ Access Granted' : '✗ Not Entered'}
                  </span>
                </td>
                <td style={{ padding: '12px 16px', fontSize: 12, color: C.muted }}>{d.time ?? '—'}</td>
                <td style={{ padding: '12px 16px' }}>
                  {!d.entry_status ? (
                    <button onClick={() => navigate(`/delegates/${d.id}`, { state: { delegate: { ...d, registration_status: true, kit_received: false, lunch_used: false, dinner_used: false, email: '', phone: '' } } })} style={{
                      background: C.success, color: '#fff', border: 'none', borderRadius: 8,
                      padding: '7px 14px', fontSize: 12, fontWeight: 600, cursor: 'pointer',
                    }}>Grant Entry</button>
                  ) : (
                    <span style={{ color: C.success, fontSize: 12, fontWeight: 600 }}>✓ Entered</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <div style={{ padding: 40, textAlign: 'center', color: C.muted }}>No delegates found</div>}
      </div>
    </div>
  );
}
