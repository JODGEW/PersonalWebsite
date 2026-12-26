import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page not found — Wenhao He',
};

export default function NotFound() {
  return (
    <main className="section">
      <span className="contact-eyebrow">404</span>
      <h1 className="hero-title">Page not found.</h1>
      <div className="hero-actions">
        <a href="/" className="btn btn-solid">Back to home</a>
      </div>
    </main>
  );
}
