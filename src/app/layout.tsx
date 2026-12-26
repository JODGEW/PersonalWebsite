import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

// Google Fonts' latin subsets, kept in the repo so builds need no network. The
// loader only accepts literals, so the unicode-range is repeated for each font.
const instrumentSans = localFont({
  src: [
    { path: './fonts/instrument-sans/InstrumentSans-latin.woff2', weight: '400', style: 'normal' },
    { path: './fonts/instrument-sans/InstrumentSans-latin.woff2', weight: '500', style: 'normal' },
    { path: './fonts/instrument-sans/InstrumentSans-latin.woff2', weight: '600', style: 'normal' },
    { path: './fonts/instrument-sans/InstrumentSans-latin.woff2', weight: '700', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-main',
  declarations: [
    {
      prop: 'unicode-range',
      value:
        'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD',
    },
  ],
});

const playfairDisplay = localFont({
  src: [
    { path: './fonts/playfair-display/PlayfairDisplay-latin.woff2', weight: '400', style: 'normal' },
    { path: './fonts/playfair-display/PlayfairDisplay-latin.woff2', weight: '500', style: 'normal' },
    { path: './fonts/playfair-display/PlayfairDisplay-latin.woff2', weight: '600', style: 'normal' },
    { path: './fonts/playfair-display/PlayfairDisplay-Italic-latin.woff2', weight: '400', style: 'italic' },
    { path: './fonts/playfair-display/PlayfairDisplay-Italic-latin.woff2', weight: '500', style: 'italic' },
    { path: './fonts/playfair-display/PlayfairDisplay-Italic-latin.woff2', weight: '600', style: 'italic' },
  ],
  display: 'swap',
  variable: '--font-display',
  adjustFontFallback: 'Times New Roman',
  declarations: [
    {
      prop: 'unicode-range',
      value:
        'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD',
    },
  ],
});

const jetbrainsMono = localFont({
  src: [
    { path: './fonts/jetbrains-mono/JetBrainsMono-latin.woff2', weight: '400', style: 'normal' },
    { path: './fonts/jetbrains-mono/JetBrainsMono-latin.woff2', weight: '500', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-alt',
  declarations: [
    {
      prop: 'unicode-range',
      value:
        'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD',
    },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://wenhaohe.com'),
  title: 'Wenhao He — Software Engineer',
  description:
    'Wenhao He builds and operates AI applications with LLM workflows, evaluation, evidence checks, and full-stack delivery. Software engineer, ResumeMatch founder, and AWS Certified Developer in New York.',
  keywords: [
    'Software Engineer',
    'AI Applications',
    'LLM Evaluation',
    'RAG',
    'Full-Stack Development',
    'Python',
    'TypeScript',
    'React',
    'AWS',
  ],
  authors: [{ name: 'Wenhao He' }],
  openGraph: {
    title: 'Wenhao He — Software Engineer',
    description:
      'AI products, reliability first. LLM applications, evaluation, evidence checks, and full-stack delivery by Wenhao He.',
    url: 'https://wenhaohe.com',
    type: 'website',
    images: [{ url: '/og.png', width: 1730, height: 909, alt: 'Wenhao He — Software Engineer. Reliable AI products.' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Wenhao He — Software Engineer',
    description: 'AI products, reliability first. LLM applications, evaluation, evidence checks, and full-stack delivery by Wenhao He.',
    images: ['/og.png'],
  },
  other: {
    'theme-color': '#FAF8F4',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Wenhao He',
  url: 'https://wenhaohe.com',
  jobTitle: 'Software Engineer',
  sameAs: ['https://www.linkedin.com/in/wenhao-he-77126a230/', 'https://github.com/JODGEW'],
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'University at Buffalo',
  },
  knowsAbout: [
    'AI Applications',
    'LLM Evaluation',
    'Retrieval-Augmented Generation',
    'Full-Stack Development',
  ],
  skills: [
    'Python',
    'TypeScript',
    'React',
    'AWS',
    'Azure Logic Apps',
    'Azure Form Recognizer',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrumentSans.variable} ${playfairDisplay.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('theme');if(t!=='dark'&&t!=='light'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.dataset.theme=t;var m=document.querySelector('meta[name=\"theme-color\"]');if(m)m.setAttribute('content',t==='dark'?'#14130F':'#FAF8F4');}catch(e){}})();",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
