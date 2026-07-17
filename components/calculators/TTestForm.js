'use client';
import React, { useState } from 'react';
import { fmt, parseNums, normCDF, S, Accordion, Step } from './utils';

export default function TTestForm() {
  const [type, setType] = useState('independent');
  const [aIn, setAIn] = useState('23, 25, 28, 22, 30');
  const [bIn, setBIn] = useState('18, 21, 19, 24, 20');
  const [alpha, setAlpha] = useState('0.05');
  const [result, setResult] = useState(null);

  function mean(arr) { return arr.reduce((a,b) => a+b) / arr.length; }
  function svar(arr) { const m = mean(arr); return arr.reduce((s,v) => s+(v-m)**2, 0) / (arr.length-1); }

  function compute() {
    const a = parseNums(aIn).valid, b = parseNums(bIn).valid;
    if (a.length < 2 || b.length < 2) { alert('Each dataset needs at least 2 values.'); return; }
    const ma = mean(a), mb = mean(b);
    let t, df;
    if (type === 'independent') {
      const va = svar(a), vb = svar(b);
      t = (ma - mb) / Math.sqrt(va/a.length + vb/b.length);
      const num = (va/a.length + vb/b.length)**2;
      const den = (va/a.length)**2/(a.length-1) + (vb/b.length)**2/(b.length-1);
      df = Math.floor(num / den);
    } else {
      if (a.length !== b.length) { alert('Paired t-test requires equal-length datasets.'); return; }
      const diffs = a.map((v, i) => v - b[i]);
      const dm = mean(diffs), ds = Math.sqrt(svar(diffs));
      t = dm / (ds / Math.sqrt(diffs.length)); df = diffs.length - 1;
    }
    const pApprox = 2 * (1 - normCDF(Math.abs(t)));
    const sig = pApprox < parseFloat(alpha);
    setResult({ t, df, pApprox, sig, ma, mb });
  }

  return (
    <div>
      <div style={{ marginBottom: '0.75rem' }}>
        <label style={S.label}>Test Type</label>
        <select style={S.select} value={type} onChange={e => setType(e.target.value)}>
          <option value="independent">Independent Samples T-Test</option>
          <option value="paired">Paired Samples T-Test</option>
        </select>
      </div>
      <div style={{ marginBottom: '0.75rem' }}><label style={S.label}>Group 1 / Dataset A</label><textarea rows={2} style={S.textarea} value={aIn} onChange={e => setAIn(e.target.value)} /></div>
      <div style={{ marginBottom: '0.75rem' }}><label style={S.label}>Group 2 / Dataset B</label><textarea rows={2} style={S.textarea} value={bIn} onChange={e => setBIn(e.target.value)} /></div>
      <div style={{ marginBottom: '0.75rem' }}>
        <label style={S.label}>Significance Level (α)</label>
        <select style={S.select} value={alpha} onChange={e => setAlpha(e.target.value)}>
          <option value="0.05">α = 0.05 (95% confidence)</option>
          <option value="0.01">α = 0.01 (99% confidence)</option>
          <option value="0.10">α = 0.10 (90% confidence)</option>
        </select>
      </div>
      <button style={{ ...S.btn, ...S.btnBlue }} onClick={compute}>Run T-Test →</button>

      {result && (
        <div style={{ marginTop: '1.25rem' }}>
          <div style={S.primaryCard}>
            <span style={S.primaryLabel}>T-Value</span>
            <div style={S.primaryValue}>{fmt(result.t)}</div>
            <div style={S.primarySub}>df = {result.df} | α = {alpha} | p ≈ {fmt(result.pApprox)}</div>
          </div>
          <div style={S.metricsGrid}>
            {[['t-statistic', fmt(result.t), '#38bdf8'], ['Degrees of Freedom', result.df, '#f8fafc'], ['p-value (approx)', fmt(result.pApprox), '#f59e0b'], ['Mean A', fmt(result.ma), '#10b981'], ['Mean B', fmt(result.mb), '#f8fafc'], ['Mean Difference', fmt(result.ma - result.mb), '#a78bfa']].map(([n, v, c]) => (
              <div key={n} style={S.metricTile}><div style={S.metricName}>{n}</div><div style={{ ...S.metricVal, color: c }}>{v}</div></div>
            ))}
          </div>
          <div style={result.sig ? S.verdictSuccess : S.verdictWarning}>
            <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: '700', marginBottom: '0.4rem' }}>{result.sig ? 'Reject the Null Hypothesis' : 'Fail to Reject the Null Hypothesis'}</div>
            <p style={{ fontSize: '0.88rem', margin: 0, lineHeight: '1.6' }}>{result.sig ? `p ≈ ${fmt(result.pApprox)} < α (${alpha}). The difference between group means is statistically significant.` : `p ≈ ${fmt(result.pApprox)} ≥ α (${alpha}). The difference is NOT statistically significant at this confidence level.`}</p>
          </div>
          <Accordion title="Show Formula & Working — Step-by-Step">
            <Step num="1" title="Group Means"><div style={S.formulaBlock}>{`Mean A = ${fmt(result.ma)} | Mean B = ${fmt(result.mb)} | Diff = ${fmt(result.ma - result.mb)}`}</div></Step>
            <Step num="2" title="T-Statistic"><div style={S.formulaBlock}>{`t = ${fmt(result.t)} | df = ${result.df}`}</div></Step>
            <Step num="✓" title={`Decision (α = ${alpha})`}><div style={S.formulaBlock}>{`p ≈ ${fmt(result.pApprox)} → ${result.sig ? 'REJECT H₀ — Significant' : 'FAIL TO REJECT H₀ — Not Significant'}`}</div></Step>
          </Accordion>
        </div>
      )}
      <div style={{ marginTop: '2rem', borderTop: '1px solid #334155', paddingTop: '1.5rem' }}>
        <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.2rem', marginBottom: '0.75rem' }}>T-Test: Independent vs Paired Samples</h2>
        <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: '1.75' }}>Independent t-test compares means from two unrelated groups. Paired t-test compares means from the same group measured twice (e.g., before vs after).</p>
        <div style={{ ...S.formulaBlock, textAlign: 'center', whiteSpace: 'pre', marginTop: '0.75rem' }}>{`Independent: t = (x̄₁ − x̄₂) / √(s₁²/n₁ + s₂²/n₂)\nPaired:      t = d̄ / (sd / √n)`}</div>
      </div>
    </div>
  );
}
