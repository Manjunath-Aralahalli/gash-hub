'use client';
import React, { useState } from 'react';
import { fmt, S } from './utils';

export default function MatrixOperationsForm() {
  const [op, setOp] = useState('det2');
  const [ma, setMa] = useState([[4,7],[2,6]]);
  const [mb, setMb] = useState([[1,2],[3,4]]);
  const [ma3, setMa3] = useState([[1,2,3],[0,1,4],[5,6,0]]);
  const [result, setResult] = useState(null);

  const is3 = op.endsWith('3');
  const needsB = op.includes('add') || op.includes('sub');

  function updateCell(setter, mat, r, c, v) {
    const m = mat.map(row => [...row]);
    m[r][c] = parseFloat(v) || 0;
    setter(m);
  }

  function MatInput({ mat, setter, label }) {
    return (
      <div style={{ marginBottom: '0.85rem' }}>
        <label style={S.label}>{label}</label>
        <div style={{ display: 'grid', gridTemplateColumns: is3 ? '1fr 1fr 1fr' : '1fr 1fr', gap: '0.5rem' }}>
          {mat.map((row, r) => row.map((val, c) => (
            <input key={`${r}${c}`} style={{ ...S.input, textAlign: 'center' }} type="number" value={val}
              onChange={e => updateCell(setter, mat, r, c, e.target.value)} placeholder={`[${r+1},${c+1}]`} />
          )))}
        </div>
      </div>
    );
  }

  function compute() {
    const A = is3 ? ma3 : ma;
    let res = '', sub = '';
    if (op === 'det2') { const d = A[0][0]*A[1][1]-A[0][1]*A[1][0]; res=`det(A) = ${fmt(d)}`; sub=`${A[0][0]}×${A[1][1]} − ${A[0][1]}×${A[1][0]} = ${fmt(d)}`; }
    else if (op === 'inv2') {
      const d = A[0][0]*A[1][1]-A[0][1]*A[1][0];
      if (Math.abs(d)<1e-10) { res='Singular Matrix\n(No inverse exists)'; sub='Determinant = 0'; }
      else { const inv=[[A[1][1]/d,-A[0][1]/d],[-A[1][0]/d,A[0][0]/d]]; res=`det = ${fmt(d)}\nA⁻¹ =\n[ ${fmt(inv[0][0])}  ${fmt(inv[0][1])} ]\n[ ${fmt(inv[1][0])}  ${fmt(inv[1][1])} ]`; }
    }
    else if (op==='add2'||op==='sub2') {
      const s = op==='add2'?1:-1;
      res=`Result =\n[ ${fmt(A[0][0]+s*mb[0][0])}  ${fmt(A[0][1]+s*mb[0][1])} ]\n[ ${fmt(A[1][0]+s*mb[1][0])}  ${fmt(A[1][1]+s*mb[1][1])} ]`;
    }
    else if (op==='det3') {
      const d=A[0][0]*(A[1][1]*A[2][2]-A[1][2]*A[2][1])-A[0][1]*(A[1][0]*A[2][2]-A[1][2]*A[2][0])+A[0][2]*(A[1][0]*A[2][1]-A[1][1]*A[2][0]);
      res=`det(A) = ${fmt(d)}`; sub='Cofactor expansion along row 1';
    }
    else if (op==='inv3') {
      const det=A[0][0]*(A[1][1]*A[2][2]-A[1][2]*A[2][1])-A[0][1]*(A[1][0]*A[2][2]-A[1][2]*A[2][0])+A[0][2]*(A[1][0]*A[2][1]-A[1][1]*A[2][0]);
      if (Math.abs(det)<1e-10) { res='Singular Matrix (det=0)\nNo inverse exists'; }
      else {
        const inv=[];
        const cofactor=(m,r,c)=>{const sub=m.filter((_,i)=>i!==r).map(row=>row.filter((_,j)=>j!==c));return(sub[0][0]*sub[1][1]-sub[0][1]*sub[1][0])*((r+c)%2===0?1:-1);};
        for(let r=0;r<3;r++){inv.push([]);for(let c=0;c<3;c++)inv[r].push(cofactor(A,r,c)/det);}
        const T=[[inv[0][0],inv[1][0],inv[2][0]],[inv[0][1],inv[1][1],inv[2][1]],[inv[0][2],inv[1][2],inv[2][2]]];
        res=`det = ${fmt(det)}\nA⁻¹ =\n`+T.map(row=>'[ '+row.map(v=>fmt(v,3)).join('  ')+' ]').join('\n');
      }
    }
    setResult({ res, sub });
  }

  return (
    <div>
      <div style={{marginBottom:'.75rem'}}><label style={S.label}>Operation</label>
        <select style={S.select} value={op} onChange={e=>{setOp(e.target.value);setResult(null);}}>
          <option value="det2">2×2 Determinant</option><option value="inv2">2×2 Inverse</option>
          <option value="add2">2×2 Addition (A+B)</option><option value="sub2">2×2 Subtraction (A−B)</option>
          <option value="det3">3×3 Determinant</option><option value="inv3">3×3 Inverse</option>
        </select>
      </div>
      <MatInput mat={is3?ma3:ma} setter={is3?setMa3:setMa} label="Matrix A" />
      {needsB && <MatInput mat={mb} setter={setMb} label="Matrix B" />}
      <button style={{...S.btn,background:'#7c3aed',color:'#fff'}} onClick={compute}>Compute →</button>
      {result && (
        <div style={{marginTop:'1.25rem'}}>
          <div style={S.primaryCard}><span style={S.primaryLabel}>Result</span>
            <div style={{...S.primaryValue,fontSize:'1.5rem',whiteSpace:'pre-wrap',lineHeight:'1.6'}}>{result.res}</div>
            {result.sub && <div style={S.primarySub}>{result.sub}</div>}
          </div>
        </div>
      )}
      <div style={{marginTop:'2rem',borderTop:'1px solid #334155',paddingTop:'1.5rem'}}>
        <h2 style={{fontFamily:'Space Grotesk, sans-serif',fontSize:'1.2rem',marginBottom:'.75rem'}}>Matrix Operations Reference</h2>
        <p style={{fontSize:'.85rem',color:'#94a3b8',lineHeight:'1.75'}}>For a 2×2 matrix [[a,b],[c,d]]: det = ad − bc. The inverse exists only when det ≠ 0, giving A⁻¹ = (1/det) · [[d,−b],[−c,a]].</p>
        <div style={{...S.formulaBlock,textAlign:'center',whiteSpace:'normal',marginTop:'.75rem'}}>det(A) = ad − bc  |  A⁻¹ = (1/det) · [[d,−b],[−c,a]]</div>
      </div>
    </div>
  );
}
