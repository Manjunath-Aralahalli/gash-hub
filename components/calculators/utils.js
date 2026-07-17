'use client';
import React from 'react';
import { useState } from 'react';

export function fmt(v, d = 4) {
  if (!isFinite(v)) return 'N/A';
  if (Math.abs(v) >= 1e6 || (Math.abs(v) < 0.0001 && v !== 0)) return v.toExponential(d);
  return parseFloat(v.toFixed(d)).toString();
}

export function parseNums(raw) {
  const items = raw.split(/[,\s]+/);
  const valid = [], skipped = [];
  items.forEach(s => {
    s = s.trim();
    if (!s) return;
    if (/^-?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(s)) valid.push(parseFloat(s));
    else skipped.push(`"${s}"`);
  });
  return { valid, skipped };
}

export function normCDF(z) {
  const a1=0.254829592, a2=-0.284496736, a3=1.421413741, a4=-1.453152027, a5=1.061405429, p=0.3275911;
  const sign = z < 0 ? -1 : 1;
  z = Math.abs(z) / Math.sqrt(2);
  const t = 1 / (1 + p * z);
  const y = 1 - (((((a5*t+a4)*t)+a3)*t+a2)*t+a1)*t*Math.exp(-z*z);
  return 0.5 * (1 + sign * y);
}

export const S = {
  card: { background: '#1e293b', borderRadius: '10px', padding: '1.5rem', border: '1px solid #334155', marginBottom: '1rem' },
  label: { display: 'block', marginBottom: '0.35rem', color: '#cbd5e1', fontSize: '0.8rem', fontWeight: '500' },
  input: { width: '100%', padding: '0.65rem 0.85rem', borderRadius: '6px', border: '1px solid #475569', background: '#0f172a', color: '#f8fafc', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.88rem', outline: 'none', boxSizing: 'border-box' },
  textarea: { width: '100%', padding: '0.65rem 0.85rem', borderRadius: '6px', border: '1px solid #475569', background: '#0f172a', color: '#f8fafc', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.88rem', outline: 'none', boxSizing: 'border-box', resize: 'vertical' },
  select: { width: '100%', padding: '0.65rem 0.85rem', borderRadius: '6px', border: '1px solid #475569', background: '#0f172a', color: '#f8fafc', fontFamily: 'inherit', fontSize: '0.88rem', outline: 'none', boxSizing: 'border-box' },
  btn: { width: '100%', padding: '0.82rem', border: 'none', borderRadius: '8px', fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.92rem', fontWeight: '700', cursor: 'pointer', marginTop: '0.75rem' },
  btnBlue:   { background: '#0284c7', color: '#fff' },
  btnGreen:  { background: '#10b981', color: '#fff' },
  btnPurple: { background: '#7c3aed', color: '#fff' },
  btnAmber:  { background: '#f59e0b', color: '#0f172a' },
  primaryCard: { background: '#162032', border: '1px solid rgba(56,189,248,.22)', borderRadius: '10px', padding: '1.4rem', marginBottom: '1rem', borderTop: '3px solid #38bdf8' },
  primaryLabel: { fontFamily: 'JetBrains Mono, monospace', fontSize: '0.6rem', color: '#38bdf8', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '0.3rem' },
  primaryValue: { fontFamily: 'Space Grotesk, sans-serif', fontSize: '2.4rem', fontWeight: '700', lineHeight: '1', color: '#f8fafc' },
  primarySub: { fontFamily: 'JetBrains Mono, monospace', fontSize: '0.73rem', color: '#cbd5e1', marginTop: '0.4rem' },
  metricsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '0.75rem', marginBottom: '1rem' },
  metricTile: { background: '#0f172a', padding: '0.85rem', borderRadius: '8px', border: '1px solid #334155', textAlign: 'center' },
  metricName: { fontSize: '0.68rem', color: '#94a3b8', marginBottom: '0.25rem' },
  metricVal: { fontFamily: 'JetBrains Mono, monospace', fontSize: '1.1rem', fontWeight: '700', color: '#f8fafc' },
  formulaBlock: { background: '#0f172a', border: '1px solid rgba(56,189,248,.22)', borderRadius: '7px', padding: '0.6rem 0.9rem', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.78rem', color: '#38bdf8', overflowX: 'auto', whiteSpace: 'pre', lineHeight: '1.8', marginTop: '0.5rem' },
  grid2: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '0.85rem' },
  grid3: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '0.85rem' },
  verdictSuccess: { padding: '1.1rem 1.3rem', borderRadius: '8px', borderLeft: '5px solid #10b981', background: '#064e3b', marginTop: '1rem' },
  verdictWarning: { padding: '1.1rem 1.3rem', borderRadius: '8px', borderLeft: '5px solid #f59e0b', background: '#78350f', marginTop: '1rem' },
  verdictDanger:  { padding: '1.1rem 1.3rem', borderRadius: '8px', borderLeft: '5px solid #ef4444', background: '#7f1d1d', marginTop: '1rem' },
  insightBox: { padding: '1rem 1.2rem', background: '#1e3a8a', borderRadius: '8px', borderLeft: '4px solid #38bdf8', marginBottom: '1rem' },
  errLog: { padding: '0.55rem 0.85rem', background: '#1e293b', color: '#f59e0b', borderRadius: '6px', fontSize: '0.78rem', fontWeight: '600', marginBottom: '0.75rem' },
};

export function Accordion({ title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ border: '1px solid rgba(56,189,248,.22)', borderRadius: '10px', overflow: 'hidden', marginBottom: '1rem' }}>
      <button onClick={() => setOpen(!open)}
        style={{ width: '100%', padding: '0.85rem 1.1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#1e293b', border: 'none', color: '#f8fafc', fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.88rem', fontWeight: '600', cursor: 'pointer', textAlign: 'left' }}>
        {title}
        <span style={{ color: '#38bdf8', fontSize: '1.1rem', transform: open ? 'rotate(45deg)' : 'none', transition: 'transform 0.2s' }}>+</span>
      </button>
      {open && (
        <div style={{ borderTop: '1px solid rgba(56,189,248,.22)', padding: '1.25rem', background: '#162032' }}>
          {children}
        </div>
      )}
    </div>
  );
}

export function Step({ num, title, children }) {
  return (
    <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.25rem' }}>
      <div style={{ flexShrink: 0, width: '24px', height: '24px', background: 'rgba(56,189,248,.1)', border: '1px solid rgba(56,189,248,.22)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.63rem', fontWeight: '700', color: '#38bdf8', marginTop: '2px' }}>
        {num}
      </div>
      <div>
        <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.3rem' }}>{title}</div>
        {children}
      </div>
    </div>
  );
}
