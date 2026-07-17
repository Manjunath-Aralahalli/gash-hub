'use client';
import React, { useState } from 'react';
import { fmt, S } from './utils';

export default function FinalExamForm() {
  const [cur, setCur] = useState('78');
  const [wt, setWt] = useState('40');
  const [tar, setTar] = useState('75');
  const [result, setResult] = useState(null);

  function compute() {
    const cv=parseFloat(cur), wv=parseFloat(wt)/100, tv=parseFloat(tar);
    const needed = (tv - cv*(1-wv)) / wv;
    let status, title, text;
    if (needed > 100) { status='danger'; title='Target Mathematically Unachievable'; text=`A score of ${fmt(needed,2)}% is required — this exceeds 100%. Consider lowering your target grade.`; }
    else if (needed < 0) { status='success'; title='Target Already Secured'; text='You have already secured your target grade regardless of the final exam result.'; }
    else { status=needed<=60?'success':needed<=80?'warning':'danger'; title=`You Need: ${fmt(needed,2)}% on Your Final`; text=`To achieve a ${tv}% course grade, score at least ${fmt(needed,2)}% on your final exam (weighted at ${wt}%).`; }
    setResult({ needed, status, title, text });
  }

  return (
    <div>
      <div style={S.grid3}>
        <div><label style={S.label}>Current Course Grade (%)</label><input style={S.input} type="number" value={cur} onChange={e=>setCur(e.target.value)} placeholder="e.g. 78"/></div>
        <div><label style={S.label}>Final Exam Weight (%)</label><input style={S.input} type="number" value={wt} onChange={e=>setWt(e.target.value)} placeholder="e.g. 40"/></div>
        <div><label style={S.label}>Target Final Grade (%)</label><input style={S.input} type="number" value={tar} onChange={e=>setTar(e.target.value)} placeholder="e.g. 75"/></div>
      </div>
      <button style={{...S.btn,...S.btnGreen}} onClick={compute}>Calculate Required Final Score →</button>
      {result && (
        <div style={{marginTop:'1.25rem'}}>
          <div style={S.primaryCard}><span style={S.primaryLabel}>Score Needed on Final Exam</span><div style={S.primaryValue}>{fmt(result.needed,2)}%</div><div style={S.primarySub}>Current: {cur}% | Final Weight: {wt}% | Target: {tar}%</div></div>
          <div style={result.status==='danger'?S.verdictDanger:result.status==='warning'?S.verdictWarning:S.verdictSuccess}>
            <div style={{fontFamily:'Space Grotesk, sans-serif',fontWeight:'700',marginBottom:'0.4rem'}}>{result.title}</div>
            <p style={{fontSize:'0.88rem',margin:0,lineHeight:'1.6'}}>{result.text}</p>
          </div>
        </div>
      )}
      <div style={{marginTop:'2rem',borderTop:'1px solid #334155',paddingTop:'1.5rem'}}>
        <h2 style={{fontFamily:'Space Grotesk, sans-serif',fontSize:'1.2rem',marginBottom:'0.75rem'}}>How the Final Exam Predictor Works</h2>
        <p style={{fontSize:'0.85rem',color:'#94a3b8',lineHeight:'1.75'}}>This tool solves for the exact final exam score needed to achieve your target course grade, accounting for the weight of the final in the overall grade calculation.</p>
        <div style={{...S.formulaBlock,textAlign:'center',whiteSpace:'normal',marginTop:'0.75rem'}}>Required Final = [Target − Current × (1 − Final Weight)] ÷ Final Weight</div>
      </div>
    </div>
  );
}
