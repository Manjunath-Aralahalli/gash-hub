'use client';
import React, { useState } from 'react';
import { fmt, S, Accordion, Step } from './utils';

export default function BreakEvenForm() {
  const [fc, setFc] = useState('50000');
  const [vc, setVc] = useState('15');
  const [sp, setSp] = useState('35');
  const [result, setResult] = useState(null);

  function compute() {
    const fcv=parseFloat(fc), vcv=parseFloat(vc), spv=parseFloat(sp);
    if (spv <= vcv) { alert('Selling price must be greater than variable cost.'); return; }
    const cm = spv - vcv;
    const beUnits = fcv / cm;
    const beRev = beUnits * spv;
    const cmPct = cm / spv * 100;
    setResult({ beUnits, beRev, cm, cmPct, fcv, vcv, spv });
  }

  return (
    <div>
      <div style={S.grid3}>
        <div><label style={S.label}>Fixed Costs ($)</label><input style={S.input} type="number" value={fc} onChange={e=>setFc(e.target.value)} placeholder="e.g. 50000"/></div>
        <div><label style={S.label}>Variable Cost per Unit ($)</label><input style={S.input} type="number" step="any" value={vc} onChange={e=>setVc(e.target.value)} placeholder="e.g. 15"/></div>
        <div><label style={S.label}>Selling Price per Unit ($)</label><input style={S.input} type="number" step="any" value={sp} onChange={e=>setSp(e.target.value)} placeholder="e.g. 35"/></div>
      </div>
      <button style={{...S.btn,...S.btnAmber}} onClick={compute}>Calculate Break-Even →</button>

      {result && (
        <div style={{marginTop:'1.25rem'}}>
          <div style={S.primaryCard}>
            <span style={S.primaryLabel}>Break-Even Volume</span>
            <div style={S.primaryValue}>{Math.ceil(result.beUnits).toLocaleString()} units</div>
            <div style={S.primarySub}>Fixed Costs ${fmt(result.fcv)} / Contribution Margin ${fmt(result.cm)} = {fmt(result.beUnits)} units</div>
          </div>
          <div style={S.metricsGrid}>
            {[
              ['Break-Even Units', Math.ceil(result.beUnits).toLocaleString(), '#38bdf8'],
              ['Break-Even Revenue', '$'+fmt(result.beRev), '#10b981'],
              ['Contribution Margin', '$'+fmt(result.cm), '#f59e0b'],
              ['CM Ratio', fmt(result.cmPct)+'%', '#f8fafc'],
            ].map(([name,val,color])=>(
              <div key={name} style={S.metricTile}><div style={S.metricName}>{name}</div><div style={{...S.metricVal,color}}>{val}</div></div>
            ))}
          </div>

          <Accordion title="Show Formula & Working — Step-by-Step">
            <Step num="1" title="Contribution Margin per Unit">
              <div style={S.formulaBlock}>{`CM = Selling Price − Variable Cost\n   = $${result.spv} − $${result.vcv} = $${fmt(result.cm)}`}</div>
            </Step>
            <Step num="2" title="Break-Even Units">
              <div style={S.formulaBlock}>{`BEP (units) = Fixed Costs / CM\n             = $${fmt(result.fcv)} / $${fmt(result.cm)}\n             = ${fmt(result.beUnits)} units (round up → ${Math.ceil(result.beUnits)})`}</div>
            </Step>
            <Step num="3" title="Break-Even Revenue">
              <div style={S.formulaBlock}>{`BEP ($) = BEP units × Selling Price\n        = ${fmt(result.beUnits)} × $${result.spv}\n        = $${fmt(result.beRev)}`}</div>
            </Step>
            <Step num="✓" title="Interpretation">
              <div style={S.formulaBlock}>{`Sell more than ${Math.ceil(result.beUnits)} units → Profitable\nSell fewer than ${Math.ceil(result.beUnits)} units → Loss`}</div>
            </Step>
          </Accordion>
        </div>
      )}

      <div style={{marginTop:'2rem',borderTop:'1px solid #334155',paddingTop:'1.5rem'}}>
        <h2 style={{fontFamily:'Space Grotesk, sans-serif',fontSize:'1.2rem',marginBottom:'.75rem'}}>Break-Even Analysis in Business</h2>
        <p style={{fontSize:'.85rem',color:'#94a3b8',lineHeight:'1.75'}}>Break-even analysis determines the minimum sales volume required to cover all costs — both fixed and variable. Above the break-even point, every additional unit sold generates pure profit equal to the contribution margin.</p>
        <div style={{...S.formulaBlock,textAlign:'center',whiteSpace:'normal',marginTop:'.75rem'}}>Break-Even Units = Fixed Costs / (Selling Price − Variable Cost per Unit)</div>
      </div>
    </div>
  );
}
