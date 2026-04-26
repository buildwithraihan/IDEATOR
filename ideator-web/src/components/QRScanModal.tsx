import React, { useState } from 'react';
import { C } from '../theme';

interface Props {
  title: string;
  onScan: (code: string) => Promise<{ name: string; message: string }>;
  onClose: () => void;
}

export default function QRScanModal({ title, onScan, onClose }: Props) {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ name: string; message: string; ok: boolean } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const res = await onScan(code.trim());
      setResult({ ...res, ok: true });
      setCode('');
    } catch (err: any) {
      setResult({ name: '', message: err?.response?.data?.message || 'QR code not found or already processed', ok: false });
    } finally {
      setLoading(false);
    }
  };

  return (
    // Backdrop
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(10,37,64,0.55)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 1000, backdropFilter: 'blur(3px)',
    }} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>

      <div style={{
        background: '#fff', borderRadius: 20, padding: 32, width: '100%', maxWidth: 420,
        boxShadow: '0 24px 80px rgba(0,0,0,0.2)', position: 'relative',
      }}>
        {/* Close */}
        <button onClick={onClose} style={{
          position: 'absolute', top: 16, right: 16, background: '#F1F5F9',
          border: 'none', borderRadius: 8, width: 32, height: 32, cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, color: C.muted,
        }}>✕</button>

        {/* Icon */}
        <div style={{
          width: 56, height: 56, borderRadius: 16, background: C.accent + '15',
          display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16,
        }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="3" width="6" height="6" rx="1" stroke={C.accent} strokeWidth="2"/>
            <rect x="15" y="3" width="6" height="6" rx="1" stroke={C.accent} strokeWidth="2"/>
            <rect x="3" y="15" width="6" height="6" rx="1" stroke={C.accent} strokeWidth="2"/>
            <rect x="5" y="5" width="2" height="2" fill={C.accent}/>
            <rect x="17" y="5" width="2" height="2" fill={C.accent}/>
            <rect x="5" y="17" width="2" height="2" fill={C.accent}/>
            <path d="M15 15h2v2h-2zM19 15v2h2M15 19h2M19 19v2h2" stroke={C.accent} strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>

        <h3 style={{ fontSize: 18, fontWeight: 800, color: C.text, marginBottom: 4 }}>{title}</h3>
        <p style={{ fontSize: 13, color: C.muted, marginBottom: 24 }}>
          Enter or paste the delegate's QR code to mark instantly.
          <br />
          <span style={{ color: C.accent, fontSize: 12 }}>📱 Camera scanning available on mobile app</span>
        </p>

        <form onSubmit={handleSubmit}>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: C.muted, marginBottom: 8 }}>
            QR CODE / DELEGATE ID
          </label>
          <div style={{
            display: 'flex', gap: 8, alignItems: 'center',
            border: `1.5px solid ${C.border}`, borderRadius: 12, padding: '10px 14px',
            marginBottom: 16, background: '#FAFBFC',
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="6" height="6" rx="1" stroke={C.muted} strokeWidth="2"/>
              <rect x="15" y="3" width="6" height="6" rx="1" stroke={C.muted} strokeWidth="2"/>
              <rect x="3" y="15" width="6" height="6" rx="1" stroke={C.muted} strokeWidth="2"/>
            </svg>
            <input
              autoFocus
              style={{ flex: 1, border: 'none', outline: 'none', fontSize: 14, background: 'transparent', color: C.text }}
              placeholder="e.g. DELEGATE-UUID-001"
              value={code}
              onChange={e => setCode(e.target.value)}
            />
          </div>

          {/* Result feedback */}
          {result && (
            <div style={{
              padding: '12px 14px', borderRadius: 10, marginBottom: 14,
              background: result.ok ? C.success + '15' : C.error + '12',
              border: `1px solid ${result.ok ? C.success + '40' : C.error + '30'}`,
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <span style={{ fontSize: 18 }}>{result.ok ? '✅' : '❌'}</span>
              <div>
                {result.name && <div style={{ fontWeight: 700, fontSize: 13, color: C.text }}>{result.name}</div>}
                <div style={{ fontSize: 12, color: result.ok ? C.success : C.error, fontWeight: 600 }}>{result.message}</div>
              </div>
            </div>
          )}

          <button type="submit" disabled={loading || !code.trim()} style={{
            width: '100%', padding: '13px', borderRadius: 12, border: 'none',
            background: code.trim() ? C.primary : C.border,
            color: '#fff', fontWeight: 700, fontSize: 14, cursor: code.trim() ? 'pointer' : 'not-allowed',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          }}>
            {loading ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ width: 14, height: 14, border: '2px solid rgba(255,255,255,0.4)', borderTopColor: '#fff', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.7s linear infinite' }} />
                Processing...
              </span>
            ) : 'Confirm & Mark'}
          </button>
        </form>

        {/* Scan another hint */}
        {result?.ok && (
          <button onClick={() => setResult(null)} style={{
            width: '100%', marginTop: 10, padding: '11px', borderRadius: 12,
            border: `1.5px solid ${C.accent}`, background: 'transparent',
            color: C.accent, fontWeight: 600, fontSize: 13, cursor: 'pointer',
          }}>
            ↩ Scan Another
          </button>
        )}
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
