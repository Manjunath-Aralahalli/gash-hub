'use client';
import React, { useState } from 'react';
import { fmt, S, Accordion, Step } from './utils';

export default function GpaPlannerForm() {
  const [cur, setCur] = useState('3.21');
  const [earn, setEarn] = useState('64');
  const [tar, setTar] = useState('3.50');
  const [rem, setRem] = useState('32');
  const [result, setResult] = useState(null);

  function compute() {
    const cv=parseFloat(cur), ev=parseFloat(earn), tv=parseFloat(tar), rv=parseFloat(rem);
    if ([cv,ev,tv,rv].some(isNaN) || rv <= 0) { alert('Please fill all four fields with valid numbers.'); return; }
    const curQP=cv*ev, totTP=tv*(ev+rv), needQP=totTP-curQP, reqAvg=needQP/rv;
    let status='success', title='', text='';
    if (reqAvg > 4.0) { status='danger'; title=`Required: ${fmt(reqAvg)} — Unattainable`; text=`A semester average of ${fmt(reqAvg)} exceeds the 4.0 maximum. Lower your target GPA or increase remaining credits.`; }
    else if (reqAvg < 0) { status='warning'; title='Target Already Exceeded'; text=`Your current trajectory already exceeds your target GPA of ${tv}. Maintain academic standing.`; }
    else if (reqAvg < 1.0) { status='warning'; title=`Required: ${fmt(reqAvg)} — Low Threshold`; text=`You only need a ${fmt(reqAvg)} average to reach ${tv}. Maintain baseline focus.`; }
    else { const g=reqAvg>=3.5?'A/A−':reqAvg>=3.0?'B+':reqAvg>=2.5?'B/B−':'C range'; status='success'; title=`Required Average: ${fmt(reqAvg)} — Achievable`; text=`Maintain a ${fmt(reqAvg)} average (≈${g}) across ${rv} remaining credits to hit a cumulative GPA of ${tv}.`; }
    setResult({ reqAvg, status, title, text, curQP, totTP, needQP, cv, ev, tv, rv });
  }

  return (
    <div>
      <div style={S.grid2}>
        <div><label style={S.label}>Current Cumulative GPA</label><input style={S.input} type="number" step="0.01" value={cur} onChange={e => setCur(e.target.value)} placeholder="e.g. 3.21" /></div>
        <div><label style={S.label}>Total Earned Credit Hours</label><input style={S.input} type="number" value={earn} onChange={e => setEarn(e.target.value)} placeholder="e.g. 64" /></div>
        <div><label style={S.label}>Desired Target GPA</label><input style={S.input} type="number" step="0.01" value={tar} onChange={e => setTar(e.target.value)} placeholder="e.g. 3.50" /></div>
        <div><label style={S.label}>Remaining Credit Hours</label><input style={S.input} type="number" value={rem} onChange={e => setRem(e.target.value)} placeholder="e.g. 32" /></div>
      </div>
      <button style={{ ...S.btn, ...S.btnGreen }} onClick={compute}>Run Target Optimization →</button>

      {result && (
        <div style={{ marginTop: '1.25rem' }}>
          <div style={result.status === 'danger' ? S.verdictDanger : result.status === 'warning' ? S.verdictWarning : S.verdictSuccess}>
            <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: '700', fontSize: '1.1rem', marginBottom: '0.4rem' }}>{result.title}</div>
            <p style={{ fontSize: '0.88rem', margin: 0, lineHeight: '1.6' }}>{result.text}</p>
          </div>
          <Accordion title="Show Formula & Working — Step-by-Step">
            <Step num="1" title="Current Quality Points"><div style={S.formulaBlock}>{`CQP = ${result.cv} × ${result.ev} = ${fmt(result.curQP)}`}</div></Step>
            <Step num="2" title="Total Target Quality Points"><div style={S.formulaBlock}>{`TTP = ${result.tv} × (${result.ev} + ${result.rv}) = ${fmt(result.totTP)}`}</div></Step>
            <Step num="3" title="Required Average"><div style={S.formulaBlock}>{`Req = (${fmt(result.totTP)} − ${fmt(result.curQP)}) / ${result.rv} = ${fmt(result.reqAvg)}`}</div></Step>
          </Accordion>
        </div>
      )}
      <div style={{ marginTop: '2rem', borderTop: '1px solid #334155', paddingTop: '1.5rem' }}>
        <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.2rem', marginBottom: '0.75rem' }}>How GPA Target Calculation Works</h2>
        <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: '1.75' }}>This calculator uses the quality-point weighting formula to find the exact semester average needed across your remaining credits to hit your target cumulative GPA.</p>
        <div style={{ ...S.formulaBlock, textAlign: 'center', whiteSpace: 'normal', marginTop: '0.75rem' }}>Required Avg = [(Target GPA × Total Credits) − (Current GPA × Earned Credits)] ÷ Remaining Credits</div>
      </div>
    </div>
  );
}
