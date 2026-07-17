'use client';
import React, { useState } from 'react';
import { fmt, normCDF, S } from './utils';

export default function PValueForm() {
  const [statType, setStatType] = useState('z');
  const [stat, setStat] = useState('2.34');
  const [tail, setTail] = useState('two');
  const [result, setResult] = useState(null);

  function compute() {
    const sv = parseFloat(stat);
    const cdf = normCDF(sv);
    const pv = tail === 'left' ? cdf : tail === 'right' ? 1 - cdf : 2 * Math.min(cdf, 1 - cdf);
    setResult({ pv, sig05: pv < 0.05, sig01: pv < 0.01 });
  }

  return (
    <div>
      <div style={S.grid2}>
        <div><label style={S.label}>Test Statistic Type</label>
          <select style={S.select} value={statType} onChange={e => setStatType(e.target.value)}>
            <option value="z">Z-Statistic</option>
            <option value="t">T-Statistic</option>
          </select>
        </div>
        <div><label style={S.label}>Test Statistic Value</label><input style={S.input} type="number" step="any" value={stat} onChange={e => setStat(e.target.value)} placeholder="e.g. 2.34" /></div>
        <div><label style={S.label}>Hypothesis Tail</label>
          <select style={S.select} value={tail} onChange={e => setTail(e.target.value)}>
            <option value="two">Two-tailed</option>
            <option value="left">Left-tailed</option>
            <option value="right">Right-tailed</option>
          </select>
        </div>
      </div>
      <button style={{ ...S.btn, ...S.btnBlue }} onClick={compute}>Calculate P-Value →</button>

      {result && (
        <div style={{ marginTop: '1.25rem' }}>
          <div style={S.primaryCard}>
            <span style={S.primaryLabel}>P-Value</span>
            <div style={S.primaryValue}>{fmt(result.pv)}</div>
          </div>
          <div style={result.sig05 ? S.verdictSuccess : S.verdictWarning}>
            <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: '700', marginBottom: '0.4rem' }}>
              {result.sig01 ? 'Highly Significant (p < 0.01)' : result.sig05 ? 'Significant (p < 0.05)' : 'Not Significant (p ≥ 0.05)'}
            </div>
            <p style={{ fontSize: '0.88rem', margin: 0, lineHeight: '1.6' }}>{result.sig05 ? `p = ${fmt(result.pv)} is below the 0.05 threshold. Reject the null hypothesis.` : `p = ${fmt(result.pv)} is above the 0.05 threshold. Fail to reject the null hypothesis.`}</p>
          </div>
        </div>
      )}
      <div style={{ marginTop: '2rem', borderTop: '1px solid #334155', paddingTop: '1.5rem' }}>
        <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.2rem', marginBottom: '0.75rem' }}>Understanding P-Values</h2>
        <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: '1.75' }}>The p-value is the probability of obtaining results at least as extreme as observed, assuming the null hypothesis is true. A small p-value (≤ 0.05) is strong evidence against H₀.</p>
      </div>
    </div>
  );
}
