'use client';
import React, { useState } from 'react';
import { fmt, parseNums, S } from './utils';

export default function PercentileRankForm() {
  const [data, setData] = useState('55,60,65,70,72,75,78,80,85,90,92,95');
  const [score, setScore] = useState('78');
  const [result, setResult] = useState(null);

  function compute() {
    const nums = parseNums(data).valid, sv = parseFloat(score);
    if (nums.length < 2) { alert('Enter at least 2 numbers in the dataset.'); return; }
    const below = nums.filter(v=>v<sv).length, equal = nums.filter(v=>v===sv).length;
    const pct = (below + 0.5*equal) / nums.length * 100;
    const mean = nums.reduce((a,b)=>a+b) / nums.length;
    setResult({ pct, below, equal, n: nums.length, mean });
  }

  return (
    <div>
      <div style={{marginBottom:'.85rem'}}><label style={S.label}>Full Dataset / Cohort Scores</label><textarea rows={3} style={S.textarea} value={data} onChange={e=>setData(e.target.value)}/></div>
      <div style={{marginBottom:'.85rem'}}><label style={S.label}>Score to Rank</label><input style={S.input} type="number" value={score} onChange={e=>setScore(e.target.value)} placeholder="e.g. 78"/></div>
      <button style={{...S.btn,...S.btnGreen}} onClick={compute}>Calculate Percentile →</button>
      {result && (
        <div style={{marginTop:'1.25rem'}}>
          <div style={S.primaryCard}><span style={S.primaryLabel}>Percentile Rank</span><div style={S.primaryValue}>{fmt(result.pct,1)}th</div><div style={S.primarySub}>{score} is at the {fmt(result.pct,1)}th percentile in a cohort of {result.n}</div></div>
          <div style={S.metricsGrid}>
            {[['Scores Below',result.below,'#10b981'],['Scores Equal',result.equal,'#38bdf8'],['Total in Cohort',result.n,'#f8fafc'],['Cohort Mean',fmt(result.mean),'#f59e0b']].map(([n,v,c])=>(
              <div key={n} style={S.metricTile}><div style={S.metricName}>{n}</div><div style={{...S.metricVal,color:c}}>{v}</div></div>
            ))}
          </div>
        </div>
      )}
      <div style={{marginTop:'2rem',borderTop:'1px solid #334155',paddingTop:'1.5rem'}}>
        <h2 style={{fontFamily:'Space Grotesk, sans-serif',fontSize:'1.2rem',marginBottom:'.75rem'}}>What is Percentile Rank?</h2>
        <p style={{fontSize:'.85rem',color:'#94a3b8',lineHeight:'1.75'}}>Percentile rank indicates the percentage of scores in a distribution that fall at or below a given score. A percentile rank of 80 means the score is higher than 80% of the cohort.</p>
        <div style={{...S.formulaBlock,textAlign:'center',whiteSpace:'normal',marginTop:'.75rem'}}>Percentile = [(Scores Below + 0.5 × Scores Equal) / n] × 100</div>
      </div>
    </div>
  );
}
