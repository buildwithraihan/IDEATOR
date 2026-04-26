import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { confirmRegistration, grantEntry, distributeKit, redeemCoupon } from '../api';
import { C } from '../theme';

export default function DelegateDetails() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [delegate, setDelegate] = useState<any>(state?.delegate);
  const [loading, setLoading] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ text: string; ok: boolean } | null>(null);

  if (!delegate) return (
    <div style={{ padding: 32 }}>
      <button onClick={() => navigate(-1)} style={backBtn}>← Back</button>
      <p style={{ color: C.muted, marginTop: 20 }}>No delegate data. Go back and select one.</p>
    </div>
  );

  const handle = async (key: string, fn: () => Promise<any>) => {
    setLoading(key); setMsg(null);
    try {
      const res = await fn();
      setDelegate(res.data.delegate);
      setMsg({ text: res.data.message, ok: true });
    } catch (e: any) {
      setMsg({ text: e?.response?.data?.message || 'Action failed', ok: false });
    } finally {
      setLoading(null);
    }
  };

  // Demo mode — toggle locally without backend
  const demoHandle = (key: string, field: string) => {
    if (delegate[field]) { setMsg({ text: `Already done!`, ok: false }); return; }
    setDelegate({ ...delegate, [field]: true });
    setMsg({ text: `${key} successful (demo)`, ok: true });
  };

  const isDemo = delegate.id === 'demo-001' || !localStorage.getItem('token')?.startsWith('ey');

  const action = (key: string, label: string, color: string, field: string, apiFn: () => Promise<any>) => {
    const done = delegate[field];
    return (
      <div key={key} style={{ marginBottom: 10 }}>
        {done ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 0', color: C.error, fontWeight: 600 }}>
            <span>✗</span> {label.replace('✔', '').trim()} — Already Done
          </div>
        ) : (
          <button
            disabled={loading === key}
            onClick={() => isDemo ? demoHandle(key, field) : handle(key, apiFn)}
            style={{
              width: '100%', padding: '13px', borderRadius: 12, border: 'none',
              background: color, color: '#fff', fontWeight: 700, fontSize: 14,
            }}
          >
            {loading === key ? 'Processing...' : label}
          </button>
        )}
      </div>
    );
  };

  return (
    <div style={{ padding: 32, maxWidth: 640, margin: '0 auto' }}>
      <button onClick={() => navigate(-1)} style={backBtn}>← Back</button>

      {/* Profile header */}
      <div style={{
        background: C.primary, borderRadius: 20, padding: 28,
        display: 'flex', alignItems: 'center', gap: 20, marginBottom: 20,
      }}>
        <div style={{
          width: 64, height: 64, borderRadius: 32, background: C.accent,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 26, fontWeight: 800, color: '#fff', flexShrink: 0,
        }}>{delegate.name?.charAt(0)}</div>
        <div>
          <h2 style={{ color: '#fff', fontSize: 20, fontWeight: 800 }}>{delegate.name}</h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13 }}>ID: {delegate.id}</p>
          <span style={{
            background: C.accent + '30', color: C.accent, borderRadius: 20,
            padding: '3px 12px', fontSize: 12, fontWeight: 600, marginTop: 6, display: 'inline-block',
          }}>{delegate.ticket_type}</span>
        </div>
      </div>

      {/* Info */}
      <div style={card}>
        <h3 style={cardTitle}>Contact</h3>
        {[['📧 Email', delegate.email], ['📞 Phone', delegate.phone]].map(([l, v]) => (
          <div key={l} style={{ display: 'flex', padding: '10px 0', borderBottom: `1px solid ${C.border}` }}>
            <span style={{ flex: 1, color: C.muted, fontSize: 13 }}>{l}</span>
            <span style={{ fontSize: 13, fontWeight: 500 }}>{v}</span>
          </div>
        ))}
      </div>

      {/* Status chips */}
      <div style={card}>
        <h3 style={cardTitle}>Status</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {[
            ['Registered', delegate.registration_status],
            ['Entry',      delegate.entry_status],
            ['Kit',        delegate.kit_received],
            ['Lunch',      delegate.lunch_used],
            ['Dinner',     delegate.dinner_used],
          ].map(([l, v]) => (
            <span key={String(l)} style={{
              background: v ? C.success + '20' : C.error + '15',
              color: v ? C.success : C.error,
              borderRadius: 20, padding: '5px 14px', fontSize: 12, fontWeight: 600,
            }}>{v ? '✓' : '✗'} {l}</span>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div style={card}>
        <h3 style={cardTitle}>Actions</h3>
        {msg && (
          <div style={{
            padding: '10px 14px', borderRadius: 10, marginBottom: 14,
            background: msg.ok ? C.success + '20' : C.error + '15',
            color: msg.ok ? C.success : C.error, fontWeight: 600, fontSize: 13,
          }}>{msg.text}</div>
        )}
        {action('register', '✔ Confirm Registration', C.success,  'registration_status', () => confirmRegistration(delegate.id))}
        {action('entry',    '✔ Grant Entry',           C.accent,   'entry_status',        () => grantEntry(delegate.id))}
        {action('kit',      '✔ Mark Kit Distributed',  C.purple,   'kit_received',        () => distributeKit(delegate.id))}
        {action('lunch',    '✔ Redeem Lunch Coupon',   C.warning,  'lunch_used',          () => redeemCoupon(delegate.id, 'lunch'))}
        {action('dinner',   '✔ Redeem Dinner Coupon',  C.pink,     'dinner_used',         () => redeemCoupon(delegate.id, 'dinner'))}
      </div>
    </div>
  );
}

const card: React.CSSProperties = { background: C.card, borderRadius: 16, padding: 20, marginBottom: 16, boxShadow: '0 2px 8px rgba(0,0,0,0.05)' };
const cardTitle: React.CSSProperties = { fontSize: 14, fontWeight: 700, marginBottom: 14 };
const backBtn: React.CSSProperties = {
  background: 'none', border: 'none', color: C.accent, fontWeight: 600,
  fontSize: 14, cursor: 'pointer', marginBottom: 20, padding: 0,
};
