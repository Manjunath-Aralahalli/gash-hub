'use client';
import React, { useState } from 'react';
import { fmt, parseNums, S, Accordion, Step } from './utils';

export default function LinearRegressionForm() {
  const [xIn, setXIn] = useState('1, 2, 3, 4, 5, 6, 7');
  const [yIn, setYIn] = useState('2, 4, 5, 4, 5, 7, 8');
  const [result, setResult] = useState(null);

  function compute() {
    const x = parseNums(xIn).valid, y = parseNums(yIn).valid;
    if (x.length < 2 || x.length !== y.length) { alert('X and Y must have the same count (at least 2).'); return; }
    const n = x.length;
    const mx = x.reduce((a,b) => a+b) / n, my = y.reduce((a,b) => a+b) / n;
    const num = x.reduce((a,b,i) => a + (b-mx)*(y[i]-my), 0);
    const dx = Math.sqrt(x.reduce((a,b) => a+(b-mx)**2, 0));
    const dy = Math.sqrt(y.reduce((a,b) => a+(b-my)**2, 0));
    const r = num / (dx * dy), r2 = r * r;
    const sx = dx / Math.sqrt(n-1), sy = dy / Math.sqrt(n-1);
    const m = r * (sy/sx), b = my - m * mx;
    const str = Math.abs(r) >= 0.9 ? 'Very Strong' : Math.abs(r) >= 0.7 ? 'Strong' : Math.abs(r) >= 0.5 ? 'Moderate' : Math.abs(r) >= 0.3 ? 'Weak' : 'Very Weak';
    setResult({ r, r2, m, b, n, str, mx, my, num, dx, dy, eq: `y = ${fmt(m)}x ${b >= 0 ? '+' : '-'} ${fmt(Math.abs(b))}` });
  }

  return (
    <div>
      <div style={{ marginBottom: '0.85rem' }}><label style={S.label}>X values (comma separated)</label><textarea rows={2} style={S.textarea} value={xIn} onChange={e => setXIn(e.target.value)} /></div>
      <div style={{ marginBottom: '0.85rem' }}><label style={S.label}>Y values (comma separated — same count as X)</label><textarea rows={2} style={S.textarea} value={yIn} onChange={e => setYIn(e.target.value)} /></div>
      <button style={{ ...S.btn, ...S.btnBlue }} onClick={compute}>Run Regression Analysis →</button>

      {result && (
        <div style={{ marginTop: '1.25rem' }}>
          <div style={S.primaryCard}>
            <span style={S.primaryLabel}>Line of Best Fit</span>
            <div style={{ ...S.primaryValue, fontSize: '1.8rem' }}>{result.eq}</div>
            <div style={S.primarySub}>Pearson r = {fmt(result.r)} | R² = {fmt(result.r2)} | n = {result.n} pairs</div>
          </div>
          <div style={S.metricsGrid}>
            {[['Pearson r', fmt(result.r), '#38bdf8'], ['R² (R-Squared)', fmt(result.r2), '#10b981'], ['Slope (m)', fmt(result.m), '#f59e0b'], ['Intercept (b)', fmt(result.b), '#f8fafc'], ['n (pairs)', result.n, '#f8fafc'], ['Strength', result.str + (result.r >= 0 ? ' (+)' : ' (−)'), '#a78bfa']].map(([n, v, c]) => (
              <div key={n} style={S.metricTile}><div style={S.metricName}>{n}</div><div style={{ ...S.metricVal, color: c }}>{v}</div></div>
            ))}
          </div>
          <Accordion title="Show Formula & Working — Step-by-Step">
            <Step num="1" title="Calculate Means"><div style={S.formulaBlock}>{`x̄ = ${fmt(result.mx)} | ȳ = ${fmt(result.my)}`}</div></Step>
            <Step num="2" title="Numerator Σ(xi−x̄)(yi−ȳ)"><div style={S.formulaBlock}>{`Σ(xi−x̄)(yi−ȳ) = ${fmt(result.num)}`}</div></Step>
            <Step num="3" title="Denominator √[Σ(xi−x̄)² · Σ(yi−ȳ)²]"><div style={S.formulaBlock}>{`√[${fmt(result.dx**2)} · ${fmt(result.dy**2)}] = ${fmt(result.dx*result.dy)}`}</div></Step>
            <Step num="4" title="Pearson r & Line of Best Fit"><div style={S.formulaBlock}>{`r = ${fmt(result.num)} / ${fmt(result.dx*result.dy)} = ${fmt(result.r)}\nSlope m = ${fmt(result.m)}\nIntercept b = ${fmt(result.b)}\nEquation: ${result.eq}`}</div></Step>
          </Accordion>
        </div>
      )}
      <div style={{ marginTop: '2rem', borderTop: '1px solid #334155', paddingTop: '1.5rem' }}>
        <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.2rem', marginBottom: '0.75rem' }}>Pearson Correlation & Linear Regression</h2>
        <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: '1.75' }}>The Pearson r measures linear relationship strength between two variables, from −1 to +1. R² explains the percentage of variance in Y explained by X.</p>
        <div style={{ ...S.formulaBlock, textAlign: 'center', whiteSpace: 'normal' }}>r = Σ[(xi−x̄)(yi−ȳ)] / √[Σ(xi−x̄)² · Σ(yi−ȳ)²]</div>
      </div>
    </div>
  );
}
