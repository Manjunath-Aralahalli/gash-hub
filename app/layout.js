import { Space_Grotesk, Inter } from 'next/font/google';

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-display' });
const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata = {
  title: 'Global Academic & Statistical Calculator Hub | GASH·Hub',
  description: '16 free precision calculators for students and researchers: statistics, GPA analytics, linear algebra, and financial mathematics. Instant results, no signup.',
  keywords: 'academic calculator, statistics calculator, gpa calculator, standard deviation, z score, linear regression, free math tools',
  openGraph: {
    title: 'Global Academic & Statistical Calculator Hub',
    description: '16 free precision calculators for students and researchers.',
    type: 'website',
    url: 'https://gashhub.com',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" href="/favicon.ico" />
        {/* Google AdSense — add your publisher ID below */}
        {/* <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossOrigin="anonymous"></script> */}
      </head>
      <body style={{ margin: 0, padding: 0, background: '#0f172a', color: '#f8fafc' }}>
        {children}
      </body>
    </html>
  );
}
