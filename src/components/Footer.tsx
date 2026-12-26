export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <span>&copy; {new Date().getFullYear()} Wenhao He</span>
        <a href="/terminal/">A little more curious? Try the terminal ↗</a>
      </div>
    </footer>
  );
}
