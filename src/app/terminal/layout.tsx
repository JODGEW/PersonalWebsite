import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Wenhao He - Terminal',
  description: 'Explore Wenhao He’s portfolio through an interactive terminal.',
  alternates: { canonical: '/terminal/' },
  openGraph: { title: 'Wenhao He - Terminal', description: 'Explore Wenhao He’s portfolio through an interactive terminal.', images: [] },
  twitter: { card: 'summary', title: 'Wenhao He - Terminal', description: 'Explore Wenhao He’s portfolio through an interactive terminal.', images: [] },
};

export default function TerminalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
