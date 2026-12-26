import type { Metadata } from 'next';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Projects from '@/components/Projects';
import Timeline from '@/components/Timeline';
import Skills from '@/components/Skills';
import Blog from '@/components/Blog';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { LightboxProvider } from '@/components/ImageLightbox';

// Set here, not in the root layout, so the terminal and 404 pages don't inherit it.
export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <LightboxProvider>
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <Projects />
        <Timeline />
        <Skills />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </LightboxProvider>
  );
}
