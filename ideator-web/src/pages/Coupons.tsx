import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { C } from '../theme';
import QRScanModal from '../components/QRScanModal';
import { getDelegateByQR, redeemCoupon } from '../api';

const mockDelegates = [
  { id: '1', name: 'Rahul Sharma',  ticket_type: 'VIP',     lunch_used: true,  dinner_used: false },
  { id: '2', name: 'Priya Mehta',   ticket_type: 'General', lunch_used: false, dinner_used: false },
  { id: '3', name: 'Amit Kumar',    ticket_type: 'Speaker', lunch_used: true,  dinner_used: true  },
  { id: '4', name: 'Sneha Patel',   ticket_type: 'General', lunch_used: true,  dinner_used: false },
  { id: '5', name: 'Vikram Singh',  ticket_type: 'VIP',     lunch_used: false, dinner_used: false },
  { id: '6', name: 'Neha Gupta',    ticket_type: 'General', lunch_used: false, dinner_used: false },
];

export default function Coupons() {
  const [search, setSearch] = useState('');
  const [showQR, setShowQR] = useState<'lunch' | 'dinner' | null>(null);
  const navigate = useNavigate();

  const handleQRScan = (type: 'lunch' | 'dinner') => async (code: string) => {
    const res = await getDelegateByQR(code);
    const delegate = res.data;
    const field = type === 'lunch' ? 'lunch_used' : 'dinner_used';
    if (delegate[field]) throw { response: { data: { message: `${type.charAt(0).toUpperCase() + type.slice(1)} coupon already used for ${delegate.name}` } } };
    await redeemCoupon(delegate.id, type);
    return { name: delegate.name, message: `✓ ${type.charAt(0).toUpperCase() + type.slice(1)} coupon redeemed` };
  };

  const filtered = mockDelegates.filter(d => d.name.toLowerCase().includes(search.toLowerCase()));
  const lunchUsed = mockDelegates.filter(d => d.lunch_used).length;
  const dinnerUsed = mockDelegates.filter(d => d.dinner_used).length;

  return (
    <div style={{ padding: '24px 28px' }}>
      <h1 style={{ fontSize: 22, fontWeight: 800, color: C.text, marginBottom: 4 }}>Food Coupons</h1>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <p style={{ color: C.muted, fontSize: 13, margin: 0 }}>Track lunch and dinner coupon redemptions</p>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={() => setShowQR('lunch')} style={{
            display: 'flex', alignItems: 'center', gap: 8, background: C.warning + '15',
            border: `1.5px solid ${C.warning}`, borderRadius: 10, padding: '8px 16px',
            color: C.warning, fontWeight: 700, fontSize: 13, cursor: 'pointer',
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="6" height="6" rx="1" stroke={C.warning} strokeWidth="2"/><rect x="15" y="3" width="6" height="6" rx="1" stroke={C.warning} strokeWidth="2"/><rect x="3" y="15" width="6" height="6" rx="1" stroke={C.warning} strokeWidth="2"/><rect x="5" y="5" width="2" height="2" fill={C.warning}/><rect x="17" y="5" width="2" height="2" fill={C.warning}/><rect x="5" y="17" width="2" height="2" fill={C.warning}/></svg>
            Scan — Lunch
          </button>
          <button onClick={() => setShowQR('dinner')} style={{
            display: 'flex', alignItems: 'center', gap: 8, background: C.pink + '15',
            border: `1.5px solid ${C.pink}`, borderRadius: 10, padding: '8px 16px',
            color: C.pink, fontWeight: 700, fontSize: 13, cursor: 'pointer',
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="6" height="6" rx="1" stroke={C.pink} strokeWidth="2"/><rect x="15" y="3" width="6" height="6" rx="1" stroke={C.pink} strokeWidth="2"/><rect x="3" y="15" width="6" height="6" rx="1" stroke={C.pink} strokeWidth="2"/><rect x="5" y="5" width="2" height="2" fill={C.pink}/><rect x="17" y="5" width="2" height="2" fill={C.pink}/><rect x="5" y="17" width="2" height="2" fill={C.pink}/></svg>
            Scan — Dinner
          </button>
        </div>
      </div>

      {showQR && (
        <QRScanModal
          title={`Scan QR — ${showQR.charAt(0).toUpperCase() + showQR.slice(1)} Coupon`}
          onScan={handleQRScan(showQR)}
          onClose={() => setShowQR(null)}
        />
      )}

      {/* Summary */}
      <div style={{ display: 'flex', gap: 14, marginBottom: 24 }}>
        {[
          { label: 'Lunch Redeemed',  value: lunchUsed,                       color: C.warning, bg: '#FFF8EC' },
          { label: 'Lunch Remaining', value: mockDelegates.length - lunchUsed, color: C.accent,  bg: '#EEF4FF' },
          { label: 'Dinner Redeemed', value: dinnerUsed,                       color: C.pink,    bg: '#FFF0F6' },
          { label: 'Dinner Remaining',value: mockDelegates.length - dinnerUsed,color: C.purple,  bg: '#F3EEFF' },
        ].map(s => (
          <div key={s.label} style={{ background: '#fff', borderRadius: 14, padding: '16px 20px', flex: 1, boxShadow: '0 1px 6px rgba(0,0,0,0.06)', borderLeft: `4px solid ${s.color}` }}>
            <div style={{ fontSize: 26, fontWeight: 800, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#fff', borderRadius: 10, padding: '8px 14px', border: `1px solid ${C.border}`, marginBottom: 16, maxWidth: 360 }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="8" stroke="#94A3B8" strokeWidth="2"/><path d="M21 21l-4.35-4.35" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round"/></svg>
        <input placeholder="Search delegate..." value={search} onChange={e => setSearch(e.target.value)}
          style={{ border: 'none', outline: 'none', fontSize: 13, color: C.text, background: 'transparent', width: '100%' }} />
      </div>

      {/* Table */}
      <div style={{ background: '#fff', borderRadius: 14, overflow: 'hidden', boxShadow: '0 1px 6px rgba(0,0,0,0.06)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#F8FAFC' }}>
              {['Delegate', 'Ticket', 'Lunch', 'Dinner', 'Action'].map(h => (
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
                  <span style={{ background: d.lunch_used ? C.success + '15' : C.border, color: d.lunch_used ? C.success : C.muted, borderRadius: 20, padding: '4px 12px', fontSize: 11, fontWeight: 700 }}>
                    {d.lunch_used ? '✓ Used' : 'Available'}
                  </span>
                </td>
                <td style={{ padding: '12px 16px' }}>
                  <span style={{ background: d.dinner_used ? C.success + '15' : C.border, color: d.dinner_used ? C.success : C.muted, borderRadius: 20, padding: '4px 12px', fontSize: 11, fontWeight: 700 }}>
                    {d.dinner_used ? '✓ Used' : 'Available'}
                  </span>
                </td>
                <td style={{ padding: '12px 16px' }}>
                  <button onClick={() => navigate(`/delegates/${d.id}`, { state: { delegate: { ...d, registration_status: true, entry_status: true, kit_received: true, email: '', phone: '' } } })} style={{
                    background: C.accent + '15', color: C.accent, border: 'none', borderRadius: 8,
                    padding: '7px 14px', fontSize: 12, fontWeight: 600, cursor: 'pointer',
                  }}>Redeem</button>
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
