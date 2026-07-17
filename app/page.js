import React from 'react';
import { calculatorRegistry } from './calculators/[slug]/calculatorData';

const sectorColors = { Statistics:'#0284c7', Academic:'#059669', Mathematics:'#7c3aed', Finance:'#b45309' };
const sectorIcons  = { Statistics:'📊', Academic:'🎓', Mathematics:'📐', Finance:'📈' };

export default function HomePage() {
  const bySector = {};
  Object.entries(calculatorRegistry).forEach(([slug, tool]) => {
    if (!bySector[tool.sector]) bySector[tool.sector] = [];
    bySector[tool.sector].push({ slug, ...tool });
  });

  return (
    <div style={{ background: '#0f172a', color: '#f8fafc', minHeight: '100vh', fontFamily: 'Inter, sans-serif' }}>

      {/* ── NAV ──────────────────────────────────────────── */}
      <nav style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(15,23,42,0.96)', backdropFilter: 'blur(16px)', borderBottom: '1px solid #334155', padding: '0 2rem', height: '62px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: '700', fontSize: '1.05rem' }}>
          GASH<span style={{ color: '#38bdf8' }}>·</span>Hub
        </div>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          {Object.keys(sectorColors).map(s => (
            <a key={s} href={`#${s.toLowerCase()}`} style={{ fontSize: '0.82rem', color: '#cbd5e1', textDecoration: 'none' }}>{s}</a>
          ))}
          <a href="/privacy" style={{ fontSize: '0.82rem', color: '#94a3b8', textDecoration: 'none' }}>Privacy</a>
          <a href="/terms" style={{ fontSize: '0.82rem', color: '#94a3b8', textDecoration: 'none' }}>Terms</a>
        </div>
      </nav>

      {/* ── HERO ─────────────────────────────────────────── */}
      <section style={{ textAlign: 'center', padding: '5rem 1.5rem 3.5rem', position: 'relative' }}>
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem', color: '#38bdf8', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '1rem' }}>
          Global Academic &amp; Statistical Calculator Hub
        </div>
        <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: '700', letterSpacing: '-0.03em', lineHeight: '1.1', marginBottom: '1.1rem', color: '#f8fafc' }}>
          Precision tools for<br /><span style={{ color: '#38bdf8' }}>every discipline</span>
        </h1>
        <p style={{ fontSize: '1rem', color: '#94a3b8', maxWidth: '520px', margin: '0 auto 2.5rem', lineHeight: '1.65' }}>
          16 free academic calculators for students, researchers, and analysts. Statistics, GPA analytics, linear algebra, and financial mathematics — all browser-based, zero data collection.
        </p>
        <div style={{ display: 'flex', gap: '2.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          {[['16', 'Calculators'], ['4', 'Disciplines'], ['100%', 'Free']].map(([val, lbl]) => (
            <div key={lbl} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.8rem', fontWeight: '700' }}>{val}<span style={{ color: '#38bdf8' }}></span></div>
              <div style={{ fontSize: '0.75rem', color: '#94a3b8', letterSpacing: '0.04em' }}>{lbl}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CALCULATOR SECTORS ───────────────────────────── */}
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem 5rem' }} id="calculators">
        {Object.entries(bySector).map(([sector, tools]) => (
          <section key={sector} id={sector.toLowerCase()} style={{ marginBottom: '3.5rem' }}>
            {/* Sector Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', paddingBottom: '0.75rem', borderBottom: '1px solid #334155' }}>
              <span style={{ fontSize: '1.4rem' }}>{sectorIcons[sector]}</span>
              <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.3rem', fontWeight: '700', color: sectorColors[sector], margin: 0 }}>
                {sector}
              </h2>
              <div style={{ flex: 1, height: '1px', background: 'rgba(56,189,248,0.1)' }}></div>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{tools.length} tools</span>
            </div>

            {/* Tool Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: '1rem' }}>
              {tools.map(tool => (
                <a key={tool.slug} href={`/calculators/${tool.slug}`} style={{ textDecoration: 'none' }}>
                  <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem', padding: '1.4rem', cursor: 'pointer', transition: 'transform 0.2s, border-color 0.2s', position: 'relative' }}
                    onMouseOver={e => { e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.borderColor='rgba(56,189,248,0.4)'; }}
                    onMouseOut={e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.borderColor='#334155'; }}>
                    <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.6rem', color: sectorColors[sector], textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.4rem' }}>{sector}</div>
                    <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.95rem', fontWeight: '700', marginBottom: '0.4rem', color: '#f8fafc' }}>{tool.heading}</div>
                    <div style={{ fontSize: '0.78rem', color: '#94a3b8', lineHeight: '1.55' }}>{tool.description}</div>
                    <div style={{ position: 'absolute', right: '1rem', top: '1.2rem', color: '#94a3b8', fontSize: '0.9rem' }}>→</div>
                  </div>
                </a>
              ))}
            </div>
          </section>
        ))}
      </main>

      {/* ── SEO CONTENT ──────────────────────────────────── */}
      <section style={{ maxWidth: '900px', margin: '0 auto', padding: '0 1.5rem 5rem' }}>
        <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.4rem', fontWeight: '700', marginBottom: '1rem', color: '#f1f5f9' }}>
          Why Use GASH·Hub?
        </h2>
        <p style={{ fontSize: '0.88rem', color: '#94a3b8', lineHeight: '1.75', marginBottom: '0.85rem' }}>
          The Global Academic &amp; Statistical Calculator Hub was built to solve one problem: the internet is full of basic calculators that give you a single answer with no explanation. Students doing homework, researchers running data analysis, and business analysts modeling financials all need to <em style={{ color: '#cbd5e1' }}>understand the working</em>, not just the output.
        </p>
        <p style={{ fontSize: '0.88rem', color: '#94a3b8', lineHeight: '1.75', marginBottom: '0.85rem' }}>
          Every tool on GASH·Hub includes a full step-by-step breakdown of the formula, showing every intermediate calculation so you can verify the logic and use it in your academic work. All 16 calculators run entirely in your browser — no server, no database, no cost, no data collection.
        </p>
        <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1rem', fontWeight: '700', color: '#38bdf8', margin: '1.5rem 0 0.5rem' }}>Academic Disclaimer</h3>
        <p style={{ fontSize: '0.85rem', color: '#64748b', lineHeight: '1.75' }}>
          All calculated values, grade projections, and statistical outputs are provided for informational and academic modeling purposes only. Verify results before submitting official academic documentation. GASH·Hub is not affiliated with any educational institution or grading authority.
        </p>
      </section>

      {/* ── FOOTER ───────────────────────────────────────── */}
      <footer style={{ borderTop: '1px solid #334155', background: '#162032', padding: '2rem 2rem 1.5rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '2rem', marginBottom: '1.5rem' }}>
          <div>
            <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: '700', fontSize: '1rem', marginBottom: '0.5rem' }}>GASH<span style={{ color: '#38bdf8' }}>·</span>Hub</div>
            <p style={{ fontSize: '0.76rem', color: '#94a3b8', lineHeight: '1.6', margin: 0 }}>Global Academic &amp; Statistical Calculator Hub. 16 free browser-based precision tools for students, researchers, and analysts worldwide.</p>
          </div>
          <div>
            <h4 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.8rem', fontWeight: '700', marginBottom: '0.65rem' }}>Quick Links</h4>
            {[['Descriptive Statistics','/calculators/descriptive-statistics'],['Z-Score Calculator','/calculators/z-score'],['GPA Planner','/calculators/gpa-planner'],['Quadratic Solver','/calculators/quadratic-solver']].map(([label,href])=>(
              <a key={href} href={href} style={{ display: 'block', fontSize: '0.76rem', color: '#94a3b8', marginBottom: '0.35rem', textDecoration: 'none' }}>{label}</a>
            ))}
          </div>
          <div>
            <h4 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.8rem', fontWeight: '700', marginBottom: '0.65rem' }}>Legal</h4>
            <a href="/privacy" style={{ display: 'block', fontSize: '0.76rem', color: '#94a3b8', marginBottom: '0.35rem', textDecoration: 'none' }}>Privacy Policy</a>
            <a href="/terms" style={{ display: 'block', fontSize: '0.76rem', color: '#94a3b8', marginBottom: '0.35rem', textDecoration: 'none' }}>Terms of Service</a>
            <a href="/terms" style={{ display: 'block', fontSize: '0.76rem', color: '#94a3b8', textDecoration: 'none' }}>Academic Disclaimer</a>
          </div>
        </div>
        <div style={{ borderTop: '1px solid #334155', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', fontSize: '0.72rem', color: '#64748b' }}>
          <span>© 2026 Global Academic &amp; Statistical Calculator Hub. All rights reserved.</span>
          <span>All calculations run client-side. No data stored or transmitted.</span>
        </div>
      </footer>

    </div>
  );
}
