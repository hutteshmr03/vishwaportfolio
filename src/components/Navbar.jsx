import React, { useState, useEffect } from 'react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Field Work', href: '#fieldwork' },
  { label: 'Awards', href: '#awards' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <style>{`
        .nav-root {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          padding: 1rem 2.5rem;
          display: flex; align-items: center; justify-content: space-between;
          transition: all 0.4s ease;
        }
        .nav-root.scrolled {
          background: rgba(13,31,15,0.97);
          border-bottom: 1px solid rgba(77,140,63,0.2);
          backdrop-filter: blur(12px);
        }
        .nav-logo {
          font-family: var(--font-display);
          font-size: 1.1rem;
          color: var(--sage);
        }
        .nav-logo span { color: var(--amber); }
        .nav-links {
          display: flex; gap: 2rem; list-style: none; align-items: center;
        }
        .nav-link {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--sage);
          opacity: 0.8;
          transition: opacity 0.2s, color 0.2s;
        }
        .nav-link:hover { opacity: 1; color: var(--amber); }
        .nav-hamburger {
          display: none;
          background: none; border: none;
          cursor: pointer; color: var(--sage);
          font-size: 1.6rem; line-height: 1;
          padding: 0.25rem;
        }
        .nav-mobile-menu {
          position: fixed; inset: 0; z-index: 200;
          background: #0a1a0b;
          display: flex; flex-direction: column;
          align-items: center; justify-content: center; gap: 2.5rem;
        }
        .nav-mobile-close {
          position: absolute; top: 1.5rem; right: 2rem;
          background: none; border: none;
          color: var(--sage); font-size: 2.2rem; cursor: pointer;
        }
        .nav-mobile-link {
          font-family: var(--font-display);
          font-size: 2rem; font-weight: 700;
          color: var(--cream);
          transition: color 0.2s;
        }
        .nav-mobile-link:hover { color: var(--sage); }

        @media (max-width: 768px) {
          .nav-root { padding: 1rem 1.25rem; }
          .nav-links { display: none; }
          .nav-hamburger { display: block; }
        }
      `}</style>

      <nav className={`nav-root${scrolled ? ' scrolled' : ''}`}>
        <div className="nav-logo">Vishwamurthy S<span>.</span></div>
        <ul className="nav-links">
          {navLinks.map(l => (
            <li key={l.href}>
              <a href={l.href} className="nav-link">{l.label}</a>
            </li>
          ))}
        </ul>
        <button className="nav-hamburger" onClick={() => setMenuOpen(true)}>☰</button>
      </nav>

      {menuOpen && (
        <div className="nav-mobile-menu">
          <button className="nav-mobile-close" onClick={() => setMenuOpen(false)}>×</button>
          {navLinks.map(l => (
            <a key={l.href} href={l.href} className="nav-mobile-link" onClick={() => setMenuOpen(false)}>
              {l.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
