'use client';
import React, { useState } from 'react';
import { fmt, S, Accordion, Step } from './utils';

export default function VectorMathForm() {
  const [ax,setAx]=useState('1'); const [ay,setAy]=useState('2'); const [az,setAz]=useState('3');
  const [bx,setBx]=useState('4'); const [by,setBy]=useState('5'); const [bz,setBz]=useState('6');
  const [result,setResult]=useState(null);

  function compute(){
    const a=[parseFloat(ax),parseFloat(ay),parseFloat(az)];
    const b=[parseFloat(bx),parseFloat(by),parseFloat(bz)];
    const dot=a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
    const ma=Math.sqrt(a[0]**2+a[1]**2+a[2]**2);
    const mb=Math.sqrt(b[0]**2+b[1]**2+b[2]**2);
    const angle=Math.acos(Math.max(-1,Math.min(1,dot/(ma*mb))))*180/Math.PI;
    const cross=[a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
    setResult({dot,ma,mb,angle,cross,a,b});
  }

  return (
    <div>
      <div style={S.grid3}>
        <div><label style={S.label}>Vector A — x</label><input style={S.input} type="number" step="any" value={ax} onChange={e=>setAx(e.target.value)}/></div>
        <div><label style={S.label}>Vector A — y</label><input style={S.input} type="number" step="any" value={ay} onChange={e=>setAy(e.target.value)}/></div>
        <div><label style={S.label}>Vector A — z</label><input style={S.input} type="number" step="any" value={az} onChange={e=>setAz(e.target.value)}/></div>
        <div><label style={S.label}>Vector B — x</label><input style={S.input} type="number" step="any" value={bx} onChange={e=>setBx(e.target.value)}/></div>
        <div><label style={S.label}>Vector B — y</label><input style={S.input} type="number" step="any" value={by} onChange={e=>setBy(e.target.value)}/></div>
        <div><label style={S.label}>Vector B — z</label><input style={S.input} type="number" step="any" value={bz} onChange={e=>setBz(e.target.value)}/></div>
      </div>
      <button style={{...S.btn,background:'#7c3aed',color:'#fff'}} onClick={compute}>Compute →</button>

      {result && (
        <div style={{marginTop:'1.25rem'}}>
          <div style={S.metricsGrid}>
            {[
              ['Dot Product (A·B)', fmt(result.dot), '#38bdf8'],
              ['|Magnitude A|', fmt(result.ma), '#10b981'],
              ['|Magnitude B|', fmt(result.mb), '#f8fafc'],
              ['Angle Between (°)', fmt(result.angle)+'°', '#f59e0b'],
            ].map(([name,val,color])=>(
              <div key={name} style={S.metricTile}><div style={S.metricName}>{name}</div><div style={{...S.metricVal,color}}>{val}</div></div>
            ))}
          </div>
          <div style={S.primaryCard}>
            <span style={S.primaryLabel}>Cross Product (A × B)</span>
            <div style={{...S.primaryValue,fontSize:'1.6rem'}}>{`(${fmt(result.cross[0])}, ${fmt(result.cross[1])}, ${fmt(result.cross[2])})`}</div>
          </div>

          <Accordion title="Show Formula & Working — Step-by-Step">
            <Step num="1" title="Dot Product A·B">
              <div style={S.formulaBlock}>{`A·B = ${ax}×${bx} + ${ay}×${by} + ${az}×${bz} = ${fmt(result.dot)}`}</div>
            </Step>
            <Step num="2" title="Magnitudes |A| and |B|">
              <div style={S.formulaBlock}>{`|A| = √(${ax}² + ${ay}² + ${az}²) = ${fmt(result.ma)}\n|B| = √(${bx}² + ${by}² + ${bz}²) = ${fmt(result.mb)}`}</div>
            </Step>
            <Step num="3" title="Angle Between Vectors">
              <div style={S.formulaBlock}>{`θ = arccos(A·B / |A||B|) = arccos(${fmt(result.dot)} / ${fmt(result.ma*result.mb)}) = ${fmt(result.angle)}°`}</div>
            </Step>
            <Step num="4" title="Cross Product A × B">
              <div style={S.formulaBlock}>{`A × B = (ay·bz−az·by, az·bx−ax·bz, ax·by−ay·bx)\n      = (${fmt(result.cross[0])}, ${fmt(result.cross[1])}, ${fmt(result.cross[2])})`}</div>
            </Step>
          </Accordion>
        </div>
      )}

      <div style={{marginTop:'2rem',borderTop:'1px solid #334155',paddingTop:'1.5rem'}}>
        <h2 style={{fontFamily:'Space Grotesk, sans-serif',fontSize:'1.2rem',marginBottom:'.75rem'}}>Vector Operations Reference</h2>
        <p style={{fontSize:'.85rem',color:'#94a3b8',lineHeight:'1.75'}}>Vectors in 3D space have both magnitude and direction. The dot product gives a scalar measuring alignment. The cross product gives a perpendicular vector. The angle between two vectors uses the inverse cosine of the normalized dot product.</p>
        <div style={{...S.formulaBlock,textAlign:'center',whiteSpace:'pre',marginTop:'.75rem'}}>{`Dot:  A·B = ax·bx + ay·by + az·bz\nCross: A×B = (ay·bz−az·by, az·bx−ax·bz, ax·by−ay·bx)\nMag:  |A| = √(ax² + ay² + az²)`}</div>
      </div>
    </div>
  );
}
