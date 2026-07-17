import React from 'react';

export const metadata = {
  title: 'Privacy Policy | GASH·Hub',
  description: 'Privacy policy for the Global Academic & Statistical Calculator Hub.',
};

export default function PrivacyPage() {
  return (
    <div style={{ background: '#0f172a', color: '#f8fafc', minHeight: '100vh', fontFamily: 'Inter, sans-serif', padding: '3rem 1.5rem' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <a href="/" style={{ color: '#38bdf8', textDecoration: 'none', fontSize: '0.875rem', fontWeight: '600' }}>← Back to GASH·Hub</a>
        <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '2rem', color: '#38bdf8', margin: '1.5rem 0 0.4rem' }}>Privacy Policy</h1>
        <p style={{ fontSize: '0.78rem', color: '#94a3b8', marginBottom: '2.5rem' }}>Last updated: June 2026 · Global Academic &amp; Statistical Calculator Hub</p>

        {[
          ['Data Processing Architecture', 'All 16 calculators on this platform execute entirely within your browser using client-side JavaScript. No numerical data, datasets, or calculation inputs are transmitted to or stored on our servers. Your academic data never leaves your device.'],
          ['Google AdSense & Cookie Tracking Declaration', 'This platform utilizes programmatic display advertisements served through Google AdSense. Third-party vendors, including Google, utilize tracking cookies to display targeted advertisements to users based on historical interaction histories across this platform and alternate web entities. Users retain the complete right to opt out of personalized cookie targeting by adjusting their parameters inside the official Google Ads Settings portal at adssettings.google.com.'],
          ['Analytics', 'We may use anonymized, aggregated analytics tools to understand platform usage patterns — such as which calculators are most used. No personally identifiable information is collected through these analytics systems.'],
          ['Third-Party Links', 'Our platform may contain links to external academic resources. We are not responsible for the privacy practices of third-party websites.'],
          ["Children's Privacy", 'Since no personal data is collected or processed on our servers, the platform is inherently safe for student use at all levels.'],
          ['Changes to This Policy', 'We reserve the right to update this Privacy Policy at any time. Changes will be reflected by updating the "Last updated" date at the top of this page.'],
        ].map(([title, text]) => (
          <div key={title} style={{ marginBottom: '1.75rem' }}>
            <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1rem', fontWeight: '700', color: '#f1f5f9', marginBottom: '0.5rem' }}>{title}</h2>
            <p style={{ fontSize: '0.88rem', color: '#94a3b8', lineHeight: '1.75', margin: 0 }}>{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
