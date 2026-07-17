'use client';
import React, { useState } from 'react';
import { fmt, S, Accordion, Step } from './utils';

export default function PermCombForm() {
  const [n, setN] = useState('10');
  const [r, setR] = useState('3');
  const [result, setResult] = useState(null);

  function fact(x) { if (x <= 1) return 1; let f = 1; for (let i = 2; i <= x; i++) f *= i; return f; }

  function compute() {
    const nv = parseInt(n), rv = parseInt(r);
    if (rv > nv || nv < 0 || rv < 0) { alert('r must be ≤ n, and both must be ≥ 0.'); return; }
    const nf = fact(nv), rf = fact(rv), nrf = fact(nv - rv);
    const nCr = nf / (rf * nrf), nPr = nf / nrf;
    setResult({ nCr, nPr, nf, rf, nrf, nv, rv });
  }

  return (
    <div>
      <div style={S.grid2}>
        <div><label style={S.label}>n (total items)</label><input style={S.input} type="number" min="0" value={n} onChange={e => setN(e.target.value)} /></div>
        <div><label style={S.label}>r (items chosen)</label><input style={S.input} type="number" min="0" value={r} onChange={e => setR(e.target.value)} /></div>
      </div>
      <button style={{ ...S.btn, background: '#7c3aed', color: '#fff' }} onClick={compute}>Calculate →</button>

      {result && (
        <div style={{ marginTop: '1.25rem' }}>
          <div style={S.metricsGrid}>
            {[
              ['ⁿCᵣ (Combinations)', result.nCr.toLocaleString(), '#38bdf8'],
              ['ⁿPᵣ (Permutations)', result.nPr.toLocaleString(), '#10b981'],
              ['n!', result.nf > 1e15 ? result.nf.toExponential(3) : result.nf.toLocaleString(), '#f8fafc'],
              ['r!', result.rf.toLocaleString(), '#f8fafc'],
              ['(n−r)!', result.nrf.toLocaleString(), '#f8fafc'],
            ].map(([name, val, color]) => (
              <div key={name} style={S.metricTile}>
                <div style={S.metricName}>{name}</div>
                <div style={{ ...S.metricVal, color }}>{val}</div>
              </div>
            ))}
          </div>

          <Accordion title="Show Formula & Working — Step-by-Step">
            <Step num="1" title="Compute Factorials">
              <div style={S.formulaBlock}>{`n! = ${result.nv}! = ${result.nf > 1e15 ? result.nf.toExponential(3) : result.nf}\nr! = ${result.rv}! = ${result.rf}\n(n−r)! = ${result.nv - result.rv}! = ${result.nrf}`}</div>
            </Step>
            <Step num="2" title="Combinations ⁿCᵣ (order does NOT matter)">
              <div style={S.formulaBlock}>{`ⁿCᵣ = n! / (r! × (n−r)!)\n     = ${result.nf > 1e15 ? result.nf.toExponential(3) : result.nf} / (${result.rf} × ${result.nrf})\n     = ${result.nCr.toLocaleString()}`}</div>
            </Step>
            <Step num="3" title="Permutations ⁿPᵣ (order DOES matter)">
              <div style={S.formulaBlock}>{`ⁿPᵣ = n! / (n−r)!\n     = ${result.nf > 1e15 ? result.nf.toExponential(3) : result.nf} / ${result.nrf}\n     = ${result.nPr.toLocaleString()}`}</div>
            </Step>
          </Accordion>
        </div>
      )}

      <div style={{ marginTop: '2rem', borderTop: '1px solid #334155', paddingTop: '1.5rem' }}>
        <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.2rem', marginBottom: '0.75rem' }}>Permutations vs Combinations</h2>
        <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: '1.75', marginBottom: '0.75rem' }}>
          <strong style={{ color: '#f8fafc' }}>Combinations</strong> count selections where order does NOT matter (choosing a team). <strong style={{ color: '#f8fafc' }}>Permutations</strong> count arrangements where order DOES matter (ranking winners).
        </p>
        <div style={{ ...S.formulaBlock, textAlign: 'center', whiteSpace: 'normal' }}>ⁿCᵣ = n! / (r! × (n−r)!)   |   ⁿPᵣ = n! / (n−r)!</div>
      </div>
    </div>
  );
}
