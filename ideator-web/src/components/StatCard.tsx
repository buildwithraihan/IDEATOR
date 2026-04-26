import React from 'react';
import { C } from '../theme';

interface Props {
  title: string;
  value: string | number;
  icon: string;
  color?: string;
}

export default function StatCard({ title, value, icon, color = C.accent }: Props) {
  return (
    <div style={{
      background: C.card, borderRadius: 14, padding: 20,
      boxShadow: '0 2px 8px rgba(0,0,0,0.06)', flex: '1 1 160px',
    }}>
      <div style={{
        width: 40, height: 40, borderRadius: 10,
        background: color + '20', display: 'flex',
        alignItems: 'center', justifyContent: 'center',
        fontSize: 20, marginBottom: 12,
      }}>{icon}</div>
      <div style={{ fontSize: 28, fontWeight: 800, color: C.text }}>{value}</div>
      <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>{title}</div>
    </div>
  );
}
