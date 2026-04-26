import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getDelegateByQR } from '../api';
import { C } from '../theme';

export default function Scanner() {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    setError('');
    setLoading(true);
    try {
      const res = await getDelegateByQR(code.trim());
      navigate(`/delegates/${res.data.id}`, { state: { delegate: res.data } });
    } catch (err: any) {
      setError(err?.response?.data?.message || 'No delegate found for this QR code');
    } finally {
      setLoading(false);
    }
  };

  // Demo: navigate with mock data
  const demoScan = () => {
    const mock = {
      id: 'demo-001', name: 'Rahul Sharma', email: 'rahul@example.com',
      phone: '+91 98765 43210', ticket_type: 'VIP',
      registration_status: false, entry_status: false,
      kit_received: false, lunch_used: false, dinner_used: false,
    };
    navigate('/delegates/demo-001', { state: { delegate: mock } });
  };

  return (
    <div style={{ padding: 32, maxWidth: 560, margin: '0 auto' }}>
      <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }}>QR Scanner</h1>
      <p style={{ color: C.muted, fontSize: 14, marginBottom: 32 }}>
        Camera scanning works on the mobile app. Enter a QR code or delegate ID below.
      </p>

      {/* Scanner visual */}
      <div style={{
        background: C.primary, borderRadius: 20, padding: 48,
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        marginBottom: 28,
      }}>
        <div style={{
          width: 160, height: 160, position: 'relative', marginBottom: 20,
        }}>
          {/* Corner brackets */}
          {[
            { top: 0, left: 0, borderRight: 'none', borderBottom: 'none' },
            { top: 0, right: 0, borderLeft: 'none', borderBottom: 'none' },
            { bottom: 0, left: 0, borderRight: 'none', borderTop: 'none' },
            { bottom: 0, right: 0, borderLeft: 'none', borderTop: 'none' },
          ].map((s, i) => (
            <div key={i} style={{
              position: 'absolute', width: 28, height: 28,
              border: `3px solid ${C.accent}`, ...s,
            }} />
          ))}
          <div style={{
            position: 'absolute', inset: 20,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 48,
          }}>⬡</div>
        </div>
        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13 }}>
          Use mobile app for live camera scanning
        </p>
      </div>

      {/* Manual input */}
      <form onSubmit={handleLookup}>
        <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: C.muted, marginBottom: 8 }}>
          QR Code / Delegate ID
        </label>
        <input
          style={{
            width: '100%', padding: '13px 14px', borderRadius: 12,
            border: `1px solid ${C.border}`, fontSize: 14, marginBottom: 12, outline: 'none',
          }}
          placeholder="Paste QR code or delegate ID..."
          value={code}
          onChange={e => setCode(e.target.value)}
        />
        {error && <p style={{ color: C.error, fontSize: 13, marginBottom: 10 }}>{error}</p>}
        <button type="submit" disabled={loading} style={{
          width: '100%', padding: 14, borderRadius: 12, border: 'none',
          background: C.primary, color: '#fff', fontWeight: 700, fontSize: 15, marginBottom: 10,
        }}>
          {loading ? 'Looking up...' : 'Look Up Delegate'}
        </button>
      </form>

      <button onClick={demoScan} style={{
        width: '100%', padding: 14, borderRadius: 12, border: `1px solid ${C.accent}`,
        background: C.accent + '15', color: C.accent, fontWeight: 700, fontSize: 14,
      }}>
        🚀 Load Demo Delegate
      </button>
    </div>
  );
}
