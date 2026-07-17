'use client';
import React, { useState } from 'react';
import { fmt, S, Accordion, Step } from './utils';

export default function TVMForm() {
  const [solve, setSolve] = useState('fv');
  const [pv, setPv] = useState('10000');
  const [fvIn, setFvIn] = useState('0');
  const [rate, setRate] = useState('6');
  const [years, setYears] = useState('10');
  const [comp, setComp] = useState('12');
  const [result, setResult] = useState(null);

  function compute() {
    const pvv=parseFloat(pv), fvv=parseFloat(fvIn);
    const rv=parseFloat(rate)/100, nv=parseFloat(years), cv=parseFloat(comp);
    let res, lbl, fvResult, pvResult;

    if (solve==='fv') {
      fvResult = pvv * Math.pow(1 + rv/cv, cv*nv);
      pvResult = pvv;
      res = fvResult; lbl = 'Future Value (FV)';
    } else {
      fvResult = fvv;
      pvResult = fvv / Math.pow(1 + rv/cv, cv*nv);
      res = pvResult; lbl = 'Present Value (PV)';
    }

    const interest = fvResult - pvResult;
    const totalReturn = (fvResult/pvResult - 1) * 100;
    setResult({ res, lbl, pvResult, fvResult, interest, totalReturn, rv, nv, cv });
  }

  return (
    <div>
      <div style={{marginBottom:'.75rem'}}>
        <label style={S.label}>Solve For</label>
        <select style={S.select} value={solve} onChange={e=>setSolve(e.target.value)}>
          <option value="fv">Future Value (FV)</option>
          <option value="pv">Present Value (PV)</option>
        </select>
      </div>
      <div style={S.grid2}>
        <div><label style={S.label}>Present Value (PV) ($)</label><input style={S.input} type="number" value={pv} onChange={e=>setPv(e.target.value)} placeholder="e.g. 10000"/></div>
        <div><label style={S.label}>Future Value (FV) — for PV solve</label><input style={S.input} type="number" value={fvIn} onChange={e=>setFvIn(e.target.value)} placeholder="e.g. 20000"/></div>
        <div><label style={S.label}>Annual Interest Rate (%)</label><input style={S.input} type="number" step="any" value={rate} onChange={e=>setRate(e.target.value)} placeholder="e.g. 6"/></div>
        <div><label style={S.label}>Number of Years</label><input style={S.input} type="number" step="any" value={years} onChange={e=>setYears(e.target.value)} placeholder="e.g. 10"/></div>
        <div>
          <label style={S.label}>Compounding Frequency</label>
          <select style={S.select} value={comp} onChange={e=>setComp(e.target.value)}>
            <option value="1">Annually (1×/year)</option>
            <option value="2">Semi-annually (2×/year)</option>
            <option value="4">Quarterly (4×/year)</option>
            <option value="12">Monthly (12×/year)</option>
            <option value="365">Daily (365×/year)</option>
          </select>
        </div>
      </div>
      <button style={{...S.btn,...S.btnAmber}} onClick={compute}>Calculate →</button>

      {result && (
        <div style={{marginTop:'1.25rem'}}>
          <div style={S.primaryCard}>
            <span style={S.primaryLabel}>{result.lbl}</span>
            <div style={S.primaryValue}>${fmt(result.res)}</div>
            <div style={S.primarySub}>r={fmt(result.rv*100)}% | n={result.nv}yr | comp={result.cv}×/yr</div>
          </div>
          <div style={S.metricsGrid}>
            {[
              ['Present Value', '$'+fmt(result.pvResult), '#38bdf8'],
              ['Future Value', '$'+fmt(result.fvResult), '#10b981'],
              ['Interest Earned', '$'+fmt(result.interest), '#f59e0b'],
              ['Total Return %', fmt(result.totalReturn)+'%', '#f8fafc'],
            ].map(([name,val,color])=>(
              <div key={name} style={S.metricTile}><div style={S.metricName}>{name}</div><div style={{...S.metricVal,color}}>{val}</div></div>
            ))}
          </div>

          <Accordion title="Show Formula & Working — Step-by-Step">
            <Step num="1" title="Identify Variables">
              <div style={S.formulaBlock}>{`PV = $${fmt(result.pvResult)}\nr per period = ${fmt(result.rv/result.cv*100, 4)}%\nTotal periods = ${result.nv} × ${result.cv} = ${result.nv*result.cv}`}</div>
            </Step>
            <Step num="2" title="Apply Compound Interest Formula">
              <div style={S.formulaBlock}>{`FV = PV × (1 + r/n)^(n×t)\nFV = $${fmt(result.pvResult)} × (1 + ${fmt(result.rv/result.cv,6)})^${result.nv*result.cv}\nFV = $${fmt(result.fvResult)}`}</div>
            </Step>
            <Step num="✓" title="Final Answer">
              <div style={S.formulaBlock}>{`${result.lbl} = $${fmt(result.res)}\nInterest Earned = $${fmt(result.interest)}\nTotal Return = ${fmt(result.totalReturn)}%`}</div>
            </Step>
          </Accordion>
        </div>
      )}

      <div style={{marginTop:'2rem',borderTop:'1px solid #334155',paddingTop:'1.5rem'}}>
        <h2 style={{fontFamily:'Space Grotesk, sans-serif',fontSize:'1.2rem',marginBottom:'.75rem'}}>Time Value of Money Fundamentals</h2>
        <p style={{fontSize:'.85rem',color:'#94a3b8',lineHeight:'1.75'}}>The core principle of TVM: money available today is worth more than the same amount in the future due to its earning potential. Compound interest causes exponential growth — the more frequently it compounds, the greater the final value.</p>
        <div style={{...S.formulaBlock,textAlign:'center',whiteSpace:'normal',marginTop:'.75rem'}}>FV = PV × (1 + r/n)^(n×t)  |  PV = FV / (1 + r/n)^(n×t)</div>
      </div>
    </div>
  );
}
