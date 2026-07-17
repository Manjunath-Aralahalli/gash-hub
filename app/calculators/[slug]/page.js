import React from 'react';
import { notFound } from 'next/navigation';
import { calculatorRegistry } from './calculatorData';

// ── All 16 imports using relative paths (no @ alias) ─────
import DescriptiveStatisticsForm from '../../../components/calculators/DescriptiveStatisticsForm';
import ZScoreForm                from '../../../components/calculators/ZScoreForm';
import LinearRegressionForm      from '../../../components/calculators/LinearRegressionForm';
import TTestForm                 from '../../../components/calculators/TTestForm';
import PValueForm                from '../../../components/calculators/PValueForm';
import GpaPlannerForm            from '../../../components/calculators/GpaPlannerForm';
import FinalExamForm             from '../../../components/calculators/FinalExamForm';
import WeightedGradeForm         from '../../../components/calculators/WeightedGradeForm';
import PercentileRankForm        from '../../../components/calculators/PercentileRankForm';
import MatrixOperationsForm      from '../../../components/calculators/MatrixOperationsForm';
import QuadraticSolverForm       from '../../../components/calculators/QuadraticSolverForm';
import PermCombForm              from '../../../components/calculators/PermCombForm';
import VectorMathForm            from '../../../components/calculators/VectorMathForm';
import TVMForm                   from '../../../components/calculators/TVMForm';
import BreakEvenForm             from '../../../components/calculators/BreakEvenForm';
import ElasticityForm            from '../../../components/calculators/ElasticityForm';

// ── Slug → Component map ──────────────────────────────────
const componentMap = {
  'descriptive-statistics':    <DescriptiveStatisticsForm />,
  'z-score':                   <ZScoreForm />,
  'linear-regression':         <LinearRegressionForm />,
  't-test':                    <TTestForm />,
  'p-value':                   <PValueForm />,
  'gpa-planner':               <GpaPlannerForm />,
  'final-exam-predictor':      <FinalExamForm />,
  'weighted-grade':            <WeightedGradeForm />,
  'percentile-rank':           <PercentileRankForm />,
  'matrix-operations':         <MatrixOperationsForm />,
  'quadratic-solver':          <QuadraticSolverForm />,
  'permutations-combinations': <PermCombForm />,
  'vector-math':               <VectorMathForm />,
  'time-value-money':          <TVMForm />,
  'break-even':                <BreakEvenForm />,
  'elasticity-demand':         <ElasticityForm />,
};

const sectorColors = {
  Statistics:  '#0284c7',
  Academic:    '#059669',
  Mathematics: '#7c3aed',
  Finance:     '#b45309',
};

// ── 1. Dynamic Meta Generator ─────────────────────────────
export async function generateMetadata({ params }) {
  const { slug } = params;
  const tool = calculatorRegistry[slug];
  if (!tool) return {};
  return {
    title: tool.title,
    description: tool.description,
    keywords: tool.keywords,
    openGraph: {
      title: tool.title,
      description: tool.description,
      type: 'website',
      url: `https://gashhub.com/calculators/${slug}`,
    },
    twitter: {
      card: 'summary',
      title: tool.title,
      description: tool.description,
    },
  };
}

// ── 2. Pre-render all 16 pages at build time (SSG) ────────
export async function generateStaticParams() {
  return Object.keys(calculatorRegistry).map(slug => ({ slug }));
}

// ── 3. Page Component ─────────────────────────────────────
export default function DynamicCalculatorPage({ params }) {
  const { slug } = params;
  const tool = calculatorRegistry[slug];

  if (!tool) notFound();

  const ActiveForm = componentMap[slug];
  const sectorColor = sectorColors[tool.sector] || '#38bdf8';

  return (
    <div style={{ backgroundColor: '#0f172a', color: '#f8fafc', minHeight: '100vh', fontFamily: 'Inter, sans-serif' }}>

      {/* NAV */}
      <nav style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(15,23,42,0.96)', backdropFilter: 'blur(16px)', borderBottom: '1px solid #334155', padding: '0 2rem', height: '62px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <a href="/" style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: '700', fontSize: '1.05rem', color: '#f8fafc', textDecoration: 'none' }}>
          GASH<span style={{ color: '#38bdf8' }}>·</span>Hub
        </a>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          {[['Statistics','descriptive-statistics'],['Academic','gpa-planner'],['Mathematics','matrix-operations'],['Finance','time-value-money']].map(([label,href]) => (
            <a key={label} href={`/calculators/${href}`} style={{ fontSize: '0.82rem', color: '#cbd5e1', textDecoration: 'none' }}>{label}</a>
          ))}
        </div>
      </nav>

      {/* MAIN */}
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2.5rem 1.5rem 5rem' }}>

        {/* Breadcrumb */}
        <div style={{ fontSize: '0.74rem', color: '#94a3b8', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <a href="/" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Home</a>
          <span>›</span>
          <a href="/" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Calculators</a>
          <span>›</span>
          <span style={{ color: sectorColor }}>{tool.sector}</span>
          <span>›</span>
          <span style={{ color: '#f8fafc' }}>{tool.heading}</span>
        </div>

        {/* Page Header */}
        <header style={{ marginBottom: '2rem', borderBottom: '1px solid #334155', paddingBottom: '1.5rem' }}>
          <span style={{ background: '#1e293b', padding: '0.25rem 0.85rem', borderRadius: '9999px', fontSize: '0.72rem', textTransform: 'uppercase', color: sectorColor, fontWeight: '700', letterSpacing: '0.08em' }}>
            {tool.sector} Module
          </span>
          <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(1.6rem, 4vw, 2.2rem)', fontWeight: '700', marginTop: '0.75rem', marginBottom: '0.5rem', color: '#f1f5f9', letterSpacing: '-0.025em', lineHeight: '1.15' }}>
            {tool.heading}
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '0.95rem', margin: 0, lineHeight: '1.6', maxWidth: '620px' }}>
            {tool.description}
          </p>
        </header>

        {/* Calculator Mounting Box */}
        <div style={{ background: '#1e293b', borderRadius: '0.875rem', padding: '2rem', border: '1px solid #334155', boxShadow: '0 10px 40px rgba(0,0,0,0.3)', marginBottom: '2rem' }}>
          {ActiveForm || (
            <div style={{ textAlign: 'center', padding: '2rem', border: '2px dashed #475569', borderRadius: '0.5rem' }}>
              <p style={{ margin: 0, color: '#cbd5e1' }}>Loading engine for <strong>{slug}</strong>…</p>
            </div>
          )}
        </div>

        {/* Related Tools */}
        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1rem', fontWeight: '700', marginBottom: '0.85rem', color: '#cbd5e1' }}>Related tools</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            {Object.entries(calculatorRegistry)
              .filter(([s, t]) => s !== slug && t.sector === tool.sector)
              .slice(0, 4)
              .map(([s, t]) => (
                <a key={s} href={`/calculators/${s}`}
                  style={{ padding: '0.45rem 0.95rem', background: '#1e293b', border: '1px solid #334155', borderRadius: '20px', fontSize: '0.8rem', color: '#cbd5e1', textDecoration: 'none' }}>
                  {t.heading}
                </a>
              ))}
          </div>
        </div>

        {/* SEO Footer */}
        <footer style={{ borderTop: '1px solid #334155', paddingTop: '2rem', color: '#94a3b8', fontSize: '0.88rem', lineHeight: '1.7' }}>
          <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.1rem', color: '#f1f5f9', marginBottom: '0.75rem' }}>
            Educational guidelines &amp; computational methodologies
          </h2>
          <p>
            This calculation model utilizes deterministic arithmetic sequences configured to match global university testing matrices.
            All mathematical parameters processed inside the <strong style={{ color: '#f1f5f9' }}>GASH·Hub {tool.heading}</strong> environment
            undergo complete local validation checks. No data is transmitted to external servers — all calculations run entirely client-side.
          </p>
          <div style={{ marginTop: '1.5rem', padding: '1rem 1.25rem', background: '#1e293b', borderRadius: '8px', fontSize: '0.78rem', color: '#64748b' }}>
            <strong style={{ color: '#94a3b8' }}>Academic disclaimer:</strong> All outputs are for informational and academic modeling purposes only.
            Verify results before use in official academic submissions.
          </div>
        </footer>

      </div>
    </div>
  );
}
