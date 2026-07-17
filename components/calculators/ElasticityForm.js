'use client';
import React, { useState } from 'react';
import { fmt, S, Accordion, Step } from './utils';

export default function ElasticityForm() {
  const [p1,setP1]=useState('100'); const [p2,setP2]=useState('120');
  const [q1,setQ1]=useState('500'); const [q2,setQ2]=useState('400');
  const [result,setResult]=useState(null);

  function compute(){
    const p1v=parseFloat(p1),p2v=parseFloat(p2),q1v=parseFloat(q1),q2v=parseFloat(q2);
    const pctP=(p2v-p1v)/p1v*100, pctQ=(q2v-q1v)/q1v*100;
    const ped=pctQ/pctP, absPed=Math.abs(ped);
    const type=absPed>1?'Elastic':absPed<1?'Inelastic':'Unit Elastic';
    const desc=absPed>1
      ?'Elastic demand — consumers are highly sensitive to price changes. A price increase will reduce total revenue.'
      :absPed<1
      ?'Inelastic demand — consumers are relatively insensitive to price. A price increase will increase total revenue.'
      :'Unit elastic — the percentage change in quantity demanded equals the percentage change in price. Total revenue is unchanged.';
    const revBefore=p1v*q1v, revAfter=p2v*q2v, revChange=revAfter-revBefore;
    setResult({ped,absPed,type,desc,pctP,pctQ,revBefore,revAfter,revChange,p1v,p2v,q1v,q2v});
  }

  return (
    <div>
      <div style={S.grid2}>
        <div><label style={S.label}>Original Price (P₁)</label><input style={S.input} type="number" step="any" value={p1} onChange={e=>setP1(e.target.value)} placeholder="e.g. 100"/></div>
        <div><label style={S.label}>New Price (P₂)</label><input style={S.input} type="number" step="any" value={p2} onChange={e=>setP2(e.target.value)} placeholder="e.g. 120"/></div>
        <div><label style={S.label}>Original Quantity Demanded (Q₁)</label><input style={S.input} type="number" value={q1} onChange={e=>setQ1(e.target.value)} placeholder="e.g. 500"/></div>
        <div><label style={S.label}>New Quantity Demanded (Q₂)</label><input style={S.input} type="number" value={q2} onChange={e=>setQ2(e.target.value)} placeholder="e.g. 400"/></div>
      </div>
      <button style={{...S.btn,...S.btnAmber}} onClick={compute}>Calculate Elasticity →</button>

      {result && (
        <div style={{marginTop:'1.25rem'}}>
          <div style={S.primaryCard}>
            <span style={S.primaryLabel}>Price Elasticity of Demand (PED)</span>
            <div style={S.primaryValue}>{fmt(result.ped)}</div>
            <div style={S.primarySub}>|PED| = {fmt(result.absPed)} → {result.type}</div>
          </div>
          <div style={S.metricsGrid}>
            {[
              ['PED Value', fmt(result.ped), '#38bdf8'],
              ['% Change in Price', fmt(result.pctP)+'%', '#f59e0b'],
              ['% Change in Qty', fmt(result.pctQ)+'%', '#10b981'],
              ['Elasticity Type', result.type, '#a78bfa'],
              ['Revenue Before', '$'+fmt(result.revBefore), '#f8fafc'],
              ['Revenue After', '$'+fmt(result.revAfter), '#f8fafc'],
              ['Revenue Change', (result.revChange>=0?'+':'')+'$'+fmt(result.revChange), result.revChange>=0?'#10b981':'#ef4444'],
            ].map(([name,val,color])=>(
              <div key={name} style={S.metricTile}><div style={S.metricName}>{name}</div><div style={{...S.metricVal,color,fontSize:name==='Elasticity Type'?'0.85rem':'1.1rem'}}>{val}</div></div>
            ))}
          </div>

          <div style={result.absPed>1?S.verdictWarning:S.verdictSuccess}>
            <div style={{fontFamily:'Space Grotesk, sans-serif',fontWeight:'700',marginBottom:'.4rem'}}>{result.type} Demand (|PED| = {fmt(result.absPed)})</div>
            <p style={{fontSize:'.88rem',margin:0,lineHeight:'1.6'}}>{result.desc}</p>
          </div>

          <Accordion title="Show Formula & Working — Step-by-Step">
            <Step num="1" title="Percentage Change in Price">
              <div style={S.formulaBlock}>{`%ΔP = (P₂ − P₁) / P₁ × 100\n     = (${result.p2v} − ${result.p1v}) / ${result.p1v} × 100\n     = ${fmt(result.pctP)}%`}</div>
            </Step>
            <Step num="2" title="Percentage Change in Quantity Demanded">
              <div style={S.formulaBlock}>{`%ΔQ = (Q₂ − Q₁) / Q₁ × 100\n     = (${result.q2v} − ${result.q1v}) / ${result.q1v} × 100\n     = ${fmt(result.pctQ)}%`}</div>
            </Step>
            <Step num="3" title="Price Elasticity of Demand">
              <div style={S.formulaBlock}>{`PED = %ΔQ / %ΔP\n    = ${fmt(result.pctQ)} / ${fmt(result.pctP)}\n    = ${fmt(result.ped)}`}</div>
            </Step>
            <Step num="4" title="Revenue Impact">
              <div style={S.formulaBlock}>{`Revenue Before = $${result.p1v} × ${result.q1v} = $${fmt(result.revBefore)}\nRevenue After  = $${result.p2v} × ${result.q2v} = $${fmt(result.revAfter)}\nChange         = ${result.revChange>=0?'+':''}$${fmt(result.revChange)}`}</div>
            </Step>
            <Step num="✓" title="Interpretation">
              <div style={S.formulaBlock}>{`|PED| = ${fmt(result.absPed)} → ${result.type}`}</div>
            </Step>
          </Accordion>
        </div>
      )}

      <div style={{marginTop:'2rem',borderTop:'1px solid #334155',paddingTop:'1.5rem'}}>
        <h2 style={{fontFamily:'Space Grotesk, sans-serif',fontSize:'1.2rem',marginBottom:'.75rem'}}>Price Elasticity of Demand</h2>
        <p style={{fontSize:'.85rem',color:'#94a3b8',lineHeight:'1.75'}}>PED measures how responsive consumer demand is to a change in price. It is a fundamental concept in microeconomics used to guide pricing strategy, tax policy, and revenue optimization decisions.</p>
        <div style={{...S.formulaBlock,textAlign:'center',whiteSpace:'normal',marginTop:'.75rem'}}>PED = (% Change in Quantity Demanded) / (% Change in Price)</div>
      </div>
    </div>
  );
}
