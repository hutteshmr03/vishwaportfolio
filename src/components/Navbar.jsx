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
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      padding: '1rem 2.5rem',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: scrolled ? 'rgba(13,31,15,0.97)' : 'transparent',
      borderBottom: scrolled ? '1px solid rgba(77,140,63,0.2)' : 'none',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      transition: 'all 0.4s ease',
    }}>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', letterSpacing: '0.02em', color: 'var(--sage)' }}>
        Vishwamurthy S<span style={{ color: 'var(--amber)' }}>.</span>
      </div>

      {/* Desktop nav */}
      <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none', alignItems: 'center' }}
          className="desktop-nav">
        {navLinks.map(link => (
          <li key={link.href}>
            <a href={link.href} style={{
              fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.12em',
              textTransform: 'uppercase', color: 'var(--sage)', opacity: 0.8,
              transition: 'opacity 0.2s, color 0.2s',
            }}
            onMouseEnter={e => { e.target.style.opacity = 1; e.target.style.color = 'var(--amber)'; }}
            onMouseLeave={e => { e.target.style.opacity = 0.8; e.target.style.color = 'var(--sage)'; }}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      {/* Hamburger */}
      <button onClick={() => setMenuOpen(!menuOpen)} style={{
        display: 'none', background: 'none', border: 'none', cursor: 'pointer',
        color: 'var(--sage)', fontSize: '1.5rem',
      }} className="hamburger">☰</button>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'var(--forest-dark)', display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: '2rem', zIndex: 200,
        }}>
          <button onClick={() => setMenuOpen(false)} style={{
            position: 'absolute', top: '1.5rem', right: '2rem',
            background: 'none', border: 'none', color: 'var(--sage)', fontSize: '2rem', cursor: 'pointer',
          }}>×</button>
          {navLinks.map(link => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)} style={{
              fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: 'var(--cream)',
            }}>{link.label}</a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
