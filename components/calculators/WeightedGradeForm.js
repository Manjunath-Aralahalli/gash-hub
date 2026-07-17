'use client';
import React, { useState } from 'react';
import { fmt, S } from './utils';

const DEFAULT_ROWS = [['Homework','20','88'],['Midterm Exam','30','75'],['Quizzes','10','92'],['Final Exam','40','80']];

export default function WeightedGradeForm() {
  const [rows, setRows] = useState(DEFAULT_ROWS.map(r => [...r]));
  const [result, setResult] = useState(null);

  function updateRow(i, j, v) { const r=[...rows]; r[i]=[...r[i]]; r[i][j]=v; setRows(r); }
  function addRow() { setRows([...rows,['','','']]); }
  function reset() { setRows(DEFAULT_ROWS.map(r=>[...r])); setResult(null); }

  function compute() {
    let total=0,tw=0;
    rows.forEach(([,wt,sc])=>{ const w=parseFloat(wt)/100,s=parseFloat(sc); if(!isNaN(w)&&!isNaN(s)){total+=w*s;tw+=w*100;} });
    const letter=total>=90?'A':total>=80?'B':total>=70?'C':total>=60?'D':'F';
    setResult({total,tw,letter});
  }

  return (
    <div>
      <p style={{fontSize:'.82rem',color:'#94a3b8',marginBottom:'1rem'}}>Enter each assignment category, its weight (%), and your score. Weights should total 100%.</p>
      {rows.map((row,i)=>(
        <div key={i} style={S.grid3}>
          <div><label style={S.label}>Category</label><input style={S.input} type="text" value={row[0]} onChange={e=>updateRow(i,0,e.target.value)} placeholder="e.g. Homework"/></div>
          <div><label style={S.label}>Weight (%)</label><input style={S.input} type="number" value={row[1]} onChange={e=>updateRow(i,1,e.target.value)} placeholder="20"/></div>
          <div><label style={S.label}>Score (%)</label><input style={S.input} type="number" value={row[2]} onChange={e=>updateRow(i,2,e.target.value)} placeholder="85"/></div>
        </div>
      ))}
      <div style={{display:'flex',gap:'.7rem',marginBottom:'1rem',flexWrap:'wrap'}}>
        <button style={{...S.btn,width:'auto',padding:'.5rem 1rem',background:'none',border:'1px solid rgba(56,189,248,.22)',color:'#cbd5e1',marginTop:0}} onClick={addRow}>+ Add Category</button>
        <button style={{...S.btn,width:'auto',padding:'.5rem 1rem',background:'none',border:'1px solid rgba(56,189,248,.22)',color:'#cbd5e1',marginTop:0}} onClick={reset}>Reset</button>
      </div>
      <button style={{...S.btn,...S.btnGreen}} onClick={compute}>Calculate Final Grade →</button>
      {result && (
        <div style={{marginTop:'1.25rem'}}>
          <div style={S.primaryCard}><span style={S.primaryLabel}>Weighted Final Grade</span><div style={S.primaryValue}>{fmt(result.total,2)}%</div><div style={S.primarySub}>Weighted average across all categories</div></div>
          <div style={S.metricsGrid}>
            <div style={S.metricTile}><div style={S.metricName}>Letter Grade</div><div style={{...S.metricVal,color:'#38bdf8'}}>{result.letter}</div></div>
            <div style={S.metricTile}><div style={S.metricName}>Total Weight Used</div><div style={S.metricVal}>{fmt(result.tw,1)}%</div></div>
          </div>
        </div>
      )}
      <div style={{marginTop:'2rem',borderTop:'1px solid #334155',paddingTop:'1.5rem'}}>
        <h2 style={{fontFamily:'Space Grotesk, sans-serif',fontSize:'1.2rem',marginBottom:'.75rem'}}>Weighted Grade Calculation</h2>
        <p style={{fontSize:'.85rem',color:'#94a3b8',lineHeight:'1.75'}}>A weighted grade reflects the proportional contribution of each assignment category to your final grade. Categories with higher weights (e.g. final exams at 40%) have greater impact than lower-weight assignments.</p>
        <div style={{...S.formulaBlock,textAlign:'center',whiteSpace:'normal',marginTop:'.75rem'}}>Final Grade = Σ(Category Score × Category Weight)</div>
      </div>
    </div>
  );
}
