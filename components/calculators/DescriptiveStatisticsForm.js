'use client';
import React, { useState } from 'react';
import { fmt, parseNums, S, Accordion, Step } from './utils';

export default function DescriptiveStatisticsForm() {
  const [input, setInput] = useState('12, 15, 12, 18, 22, 15, 30, 24, 11');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  function compute(raw) {
    setError('');
    const { valid, skipped } = parseNums(raw);
    if (skipped.length) setError(`Auto-ignored: ${skipped.join(', ')}`);
    if (valid.length < 2) { setResult(null); return; }

    const n = valid.length;
    const sorted = [...valid].sort((a, b) => a - b);
    const sum = valid.reduce((a, b) => a + b, 0);
    const mean = sum / n;
    const median = n % 2 === 0 ? (sorted[n/2-1] + sorted[n/2]) / 2 : sorted[Math.floor(n/2)];

    const freq = {};
    valid.forEach(v => freq[v] = (freq[v] || 0) + 1);
    const maxF = Math.max(...Object.values(freq));
    const modes = Object.keys(freq).filter(k => +freq[k] === maxF).map(Number);
    const modeStr = modes.length === n ? 'No mode' : modes.join(', ');

    const devs = valid.map(v => v - mean);
    const sqDevs = devs.map(d => d * d);
    const sumSq = sqDevs.reduce((a, b) => a + b, 0);
    const sVar = sumSq / (n - 1), pVar = sumSq / n;
    const sStd = Math.sqrt(sVar), pStd = Math.sqrt(pVar);
    const cv = sStd / Math.abs(mean) * 100;
    const skew = n > 2 ? (n / ((n-1)*(n-2))) * devs.reduce((a,_,i) => a + Math.pow(devs[i],3)/Math.pow(sStd,3), 0) : 0;

    setResult({ n, mean, median, modeStr, sStd, pStd, sVar, pVar, cv, skew,
      sum, min: sorted[0], max: sorted[n-1], range: sorted[n-1]-sorted[0],
      sumSq, devs, sqDevs, valid });
  }

  function handleInput(val) { setInput(val); compute(val); }

  return (
    <div>
      {/* Input */}
      <div style={{ marginBottom: '0.85rem' }}>
        <label style={S.label}>Enter numbers (comma or space separated)</label>
        <textarea rows={3} style={S.textarea} value={input}
          onChange={e => handleInput(e.target.value)}
          placeholder="e.g. 12, 15, 18, 22, 15, 30, 24, 11" />
      </div>
      {error && <div style={S.errLog}>⚠ {error}</div>}
      <div style={{ display: 'flex', gap: '0.7rem', flexWrap: 'wrap' }}>
        <button style={{ ...S.btn, ...S.btnBlue, flex: 1 }} onClick={() => compute(input)}>Compute All Statistics →</button>
        <button style={{ ...S.btn, width: 'auto', padding: '0.82rem 1rem', background: 'none', border: '1px solid rgba(56,189,248,.22)', color: '#cbd5e1', marginTop: '0.75rem' }}
          onClick={() => { const ex='14,18,11,13,6,8,2,19,23,4,17,12,9,21,16,7,15,10,5,20'; setInput(ex); compute(ex); }}>
          Load Example
        </button>
      </div>

      {/* Results */}
      {result && (
        <div style={{ marginTop: '1.25rem' }}>
          <div style={S.primaryCard}>
            <span style={S.primaryLabel}>Sample Standard Deviation (s)</span>
            <div style={S.primaryValue}>{fmt(result.sStd)}</div>
            <div style={S.primarySub}>s = √({fmt(result.sumSq)} / {result.n - 1}) = {fmt(result.sStd)}</div>
          </div>

          <div style={S.metricsGrid}>
            {[
              ['Count (n)', result.n, '#38bdf8'],
              ['Mean (x̄)', fmt(result.mean), '#10b981'],
              ['Median', fmt(result.median), '#f8fafc'],
              ['Mode', result.modeStr, '#f8fafc'],
              ['Sample Std Dev', fmt(result.sStd), '#f59e0b'],
              ['Pop. Std Dev', fmt(result.pStd), '#f8fafc'],
              ['Sample Variance', fmt(result.sVar), '#f8fafc'],
              ['Pop. Variance', fmt(result.pVar), '#f8fafc'],
              ['Range', fmt(result.range), '#f8fafc'],
              ['Min', fmt(result.min), '#f8fafc'],
              ['Max', fmt(result.max), '#f8fafc'],
              ['Sum (Σx)', fmt(result.sum), '#f8fafc'],
              ['Coeff. of Variation', isFinite(result.cv) ? fmt(result.cv) + '%' : 'N/A', '#f8fafc'],
              ['Skewness', fmt(result.skew), '#f8fafc'],
            ].map(([name, val, color]) => (
              <div key={name} style={S.metricTile}>
                <div style={S.metricName}>{name}</div>
                <div style={{ ...S.metricVal, color }}>{val}</div>
              </div>
            ))}
          </div>

          <div style={S.insightBox}>
            <div style={{ color: '#38bdf8', fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.88rem', fontWeight: '600', marginBottom: '0.3rem' }}>Automated Analysis Insights</div>
            <p style={{ fontSize: '0.85rem', lineHeight: '1.65', margin: 0 }}>
              {result.sStd > result.mean * 0.5
                ? `High Variance Detected. Std Dev (${fmt(result.sStd)}) is over 50% of Mean (${fmt(result.mean)}). Wide data spread — consider investigating potential outliers.`
                : `Stable Profile. Mean (${fmt(result.mean)}) with Std Dev (${fmt(result.sStd)}). Tight, consistent grouping with minimal outlier interference.`}
            </p>
          </div>

          <Accordion title="Show Formula & Working — Step-by-Step">
            <Step num="1" title="Calculate the Mean (x̄)">
              <div style={S.formulaBlock}>{`x̄ = Σxi / n = ${fmt(result.sum)} / ${result.n} = ${fmt(result.mean)}`}</div>
            </Step>
            <Step num="2" title="Compute deviations and squared deviations">
              <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.75rem' }}>
                <thead><tr style={{ background: '#0f172a' }}>
                  {['#','xi','xi − x̄','(xi − x̄)²'].map(h => <th key={h} style={{ padding: '0.35rem 0.65rem', textAlign: 'left', color: '#94a3b8', borderBottom: '1px solid rgba(56,189,248,.2)' }}>{h}</th>)}
                </tr></thead>
                <tbody>{result.valid.slice(0, 12).map((v, i) => (
                  <tr key={i}><td style={{ padding: '0.3rem 0.65rem', borderBottom: '1px solid rgba(255,255,255,.04)' }}>{i+1}</td>
                    <td style={{ padding: '0.3rem 0.65rem', borderBottom: '1px solid rgba(255,255,255,.04)' }}>{fmt(v)}</td>
                    <td style={{ padding: '0.3rem 0.65rem', borderBottom: '1px solid rgba(255,255,255,.04)' }}>{fmt(result.devs[i])}</td>
                    <td style={{ padding: '0.3rem 0.65rem', borderBottom: '1px solid rgba(255,255,255,.04)', color: '#38bdf8' }}>{fmt(result.sqDevs[i])}</td>
                  </tr>
                ))}</tbody>
              </table>
              {result.n > 12 && <p style={{ fontSize: '0.72rem', color: '#94a3b8', marginTop: '0.35rem' }}>Showing first 12 of {result.n} rows.</p>}
            </Step>
            <Step num="3" title="Sum of squared deviations">
              <div style={S.formulaBlock}>{`Σ(xi − x̄)² = ${fmt(result.sumSq)}`}</div>
            </Step>
            <Step num="4" title="Sample Variance (÷ n−1, Bessel's Correction)">
              <div style={S.formulaBlock}>{`s² = ${fmt(result.sumSq)} / ${result.n - 1} = ${fmt(result.sVar)}`}</div>
            </Step>
            <Step num="5" title="Sample Standard Deviation = √Variance">
              <div style={S.formulaBlock}>{`s = √${fmt(result.sVar)} = ${fmt(result.sStd)}`}</div>
            </Step>
            <Step num="✓" title="Final Answer">
              <div style={S.formulaBlock}>{`s = ${fmt(result.sStd)}  |  σ = ${fmt(result.pStd)}  |  Median = ${fmt(result.median)}`}</div>
            </Step>
          </Accordion>
        </div>
      )}

      {/* SEO Content */}
      <div style={{ marginTop: '2rem', borderTop: '1px solid #334155', paddingTop: '1.5rem' }}>
        <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.2rem', marginBottom: '0.75rem' }}>About Descriptive Statistics</h2>
        <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: '1.75', marginBottom: '0.75rem' }}>Descriptive statistics summarize the central tendency and dispersion of a dataset. They form the foundation of all statistical analysis — researchers always compute descriptives before applying inferential tests.</p>
        <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.95rem', color: '#38bdf8', margin: '1rem 0 0.4rem' }}>Bessel's Correction: Why We Divide by n−1</h3>
        <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: '1.75' }}>The sample standard deviation divides by (n−1) rather than n to correct for the bias introduced when estimating population variance from a sample. This is known as Bessel's correction.</p>
        <div style={{ ...S.formulaBlock, textAlign: 'center', whiteSpace: 'normal' }}>s = √[ Σ(xi − x̄)² / (n − 1) ]</div>
      </div>
    </div>
  );
}
