'use client';
import React, { useState } from 'react';
import { fmt, normCDF, S, Accordion, Step } from './utils';

export default function ZScoreForm() {
  const [x, setX] = useState('85');
  const [mu, setMu] = useState('70');
  const [sigma, setSigma] = useState('10');
  const [tail, setTail] = useState('left');
  const [result, setResult] = useState(null);

  function compute() {
    const xv = parseFloat(x), muv = parseFloat(mu), sigv = parseFloat(sigma);
    if (!sigv) { alert('Standard deviation cannot be zero.'); return; }
    const z = (xv - muv) / sigv;
    const cdf = normCDF(z);
    const pv = tail === 'left' ? cdf : tail === 'right' ? 1 - cdf : 2 * Math.min(cdf, 1 - cdf);
    setResult({ z, cdf, pv, pct: cdf * 100 });
  }

  return (
    <div>
      <div style={S.grid2}>
        <div><label style={S.label}>Raw Score (x)</label><input style={S.input} type="number" value={x} onChange={e => setX(e.target.value)} placeholder="e.g. 85" /></div>
        <div><label style={S.label}>Population Mean (μ)</label><input style={S.input} type="number" value={mu} onChange={e => setMu(e.target.value)} placeholder="e.g. 70" /></div>
        <div><label style={S.label}>Standard Deviation (σ)</label><input style={S.input} type="number" value={sigma} onChange={e => setSigma(e.target.value)} placeholder="e.g. 10" /></div>
        <div><label style={S.label}>Tail Direction</label>
          <select style={S.select} value={tail} onChange={e => setTail(e.target.value)}>
            <option value="left">Left tail (below)</option>
            <option value="right">Right tail (above)</option>
            <option value="two">Two-tailed</option>
          </select>
        </div>
      </div>
      <button style={{ ...S.btn, ...S.btnBlue }} onClick={compute}>Calculate Z-Score →</button>

      {result && (
        <div style={{ marginTop: '1.25rem' }}>
          <div style={S.primaryCard}>
            <span style={S.primaryLabel}>Z-Score</span>
            <div style={S.primaryValue}>{fmt(result.z)}</div>
            <div style={S.primarySub}>z = ({x} − {mu}) / {sigma} = {fmt(result.z)}</div>
          </div>
          <div style={S.metricsGrid}>
            {[['Z-Score', fmt(result.z), '#38bdf8'], ['Percentile', fmt(result.pct, 2) + '%', '#10b981'], ['P-Value (' + tail + ')', fmt(result.pv), '#f59e0b']].map(([n, v, c]) => (
              <div key={n} style={S.metricTile}><div style={S.metricName}>{n}</div><div style={{ ...S.metricVal, color: c }}>{v}</div></div>
            ))}
          </div>
          <Accordion title="Show Formula & Working — Step-by-Step">
            <Step num="1" title="Apply Z-Score Formula">
              <div style={S.formulaBlock}>{`Z = (x − μ) / σ = (${x} − ${mu}) / ${sigma} = ${fmt(result.z)}`}</div>
            </Step>
            <Step num="2" title="Find Cumulative Probability (CDF)">
              <div style={S.formulaBlock}>{`P(X ≤ x) = Φ(${fmt(result.z)}) = ${fmt(result.cdf, 4)}`}</div>
            </Step>
            <Step num="✓" title="Final Answer">
              <div style={S.formulaBlock}>{`Z = ${fmt(result.z)} | Percentile = ${fmt(result.pct, 2)}% | P-value (${tail}) = ${fmt(result.pv)}`}</div>
            </Step>
          </Accordion>
        </div>
      )}
      <div style={{ marginTop: '2rem', borderTop: '1px solid #334155', paddingTop: '1.5rem' }}>
        <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.2rem', marginBottom: '0.75rem' }}>What is a Z-Score?</h2>
        <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: '1.75' }}>A Z-score (standard score) tells you how many standard deviations a data point is from the population mean. It standardizes values from different distributions onto a common scale for direct comparison.</p>
        <div style={{ ...S.formulaBlock, textAlign: 'center', whiteSpace: 'normal', marginTop: '0.75rem' }}>Z = (x − μ) / σ</div>
      </div>
    </div>
  );
}
