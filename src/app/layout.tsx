import type { Metadata } from 'next';
import { Instrument_Sans, Playfair_Display, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-main',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-display',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-alt',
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
