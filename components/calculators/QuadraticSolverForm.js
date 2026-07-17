'use client';
import React, { useState } from 'react';
import { fmt, S, Accordion, Step } from './utils';

export default function QuadraticSolverForm() {
  const [a, setA] = useState('1');
  const [b, setB] = useState('-5');
  const [c, setC] = useState('6');
  const [result, setResult] = useState(null);

  function compute() {
    const av=parseFloat(a), bv=parseFloat(b), cv=parseFloat(c);
    if(av===0){alert('a cannot be 0.');return;}
    const disc=bv*bv-4*av*cv;
    let roots, type;
    if(disc>0){
      const r1=(-bv+Math.sqrt(disc))/(2*av), r2=(-bv-Math.sqrt(disc))/(2*av);
      roots=`x₁ = ${fmt(r1)}\nx₂ = ${fmt(r2)}`; type='Two Real Roots';
    } else if(disc===0){
      roots=`x = ${fmt(-bv/(2*av))} (repeated)`; type='One Repeated Root';
    } else {
      const re=fmt(-bv/(2*av)), im=fmt(Math.sqrt(-disc)/(2*av));
      roots=`x = ${re} + ${im}i\nx = ${re} − ${im}i`; type='Complex Roots';
    }
    const vx=-bv/(2*av), vy=av*vx*vx+bv*vx+cv;
    setResult({disc, roots, type, vx, vy, av, bv, cv});
  }

  return (
    <div>
      <p style={{fontSize:'.82rem',color:'#94a3b8',marginBottom:'1rem'}}>Solve ax² + bx + c = 0</p>
      <div style={S.grid3}>
        <div><label style={S.label}>a (coeff of x²)</label><input style={S.input} type="number" step="any" value={a} onChange={e=>setA(e.target.value)}/></div>
        <div><label style={S.label}>b (coeff of x)</label><input style={S.input} type="number" step="any" value={b} onChange={e=>setB(e.target.value)}/></div>
        <div><label style={S.label}>c (constant)</label><input style={S.input} type="number" step="any" value={c} onChange={e=>setC(e.target.value)}/></div>
      </div>
      <button style={{...S.btn,background:'#7c3aed',color:'#fff'}} onClick={compute}>Solve →</button>

      {result && (
        <div style={{marginTop:'1.25rem'}}>
          <div style={S.primaryCard}>
            <span style={S.primaryLabel}>Roots</span>
            <div style={{...S.primaryValue,fontSize:'1.8rem',whiteSpace:'pre'}}>{result.roots}</div>
          </div>
          <div style={S.metricsGrid}>
            {[['Discriminant',fmt(result.disc),'#38bdf8'],['Root Type',result.type,'#f8fafc'],['Vertex x',fmt(result.vx),'#f59e0b'],['Vertex y',fmt(result.vy),'#f8fafc']].map(([n,v,col])=>(
              <div key={n} style={S.metricTile}><div style={S.metricName}>{n}</div><div style={{...S.metricVal,color:col}}>{v}</div></div>
            ))}
          </div>
          <Accordion title="Show Formula & Working — Step-by-Step">
            <Step num="1" title="Calculate Discriminant">
              <div style={S.formulaBlock}>{`Δ = b² − 4ac = ${result.bv}² − 4(${result.av})(${result.cv}) = ${fmt(result.disc)}`}</div>
            </Step>
            <Step num="2" title="Apply Quadratic Formula">
              <div style={S.formulaBlock}>{`x = (−${result.bv} ± √${fmt(result.disc)}) / (2 × ${result.av})\n${result.roots}`}</div>
            </Step>
            <Step num="3" title="Vertex of Parabola">
              <div style={S.formulaBlock}>{`Vertex: (${fmt(result.vx)}, ${fmt(result.vy)})`}</div>
            </Step>
          </Accordion>
        </div>
      )}

      <div style={{marginTop:'2rem',borderTop:'1px solid #334155',paddingTop:'1.5rem'}}>
        <h2 style={{fontFamily:'Space Grotesk, sans-serif',fontSize:'1.2rem',marginBottom:'.75rem'}}>The Quadratic Formula</h2>
        <div style={{...S.formulaBlock,textAlign:'center',whiteSpace:'normal'}}>x = (−b ± √(b² − 4ac)) / 2a</div>
      </div>
    </div>
  );
}
