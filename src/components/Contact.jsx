import React from 'react';

export default function Contact() {
  return (
    <section id="contact" style={{
      padding: '7rem 2.5rem 4rem',
      background: 'linear-gradient(180deg, #0a1a0b 0%, #060f07 100%)',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Background text */}
      <div style={{
        position: 'absolute', left: '50%', top: '50%',
        transform: 'translate(-50%, -50%)',
        fontFamily: 'var(--font-display)', fontSize: '12rem', fontWeight: 900, fontStyle: 'italic',
        color: 'rgba(45,90,39,0.04)', whiteSpace: 'nowrap', pointerEvents: 'none', userSelect: 'none',
      }}>CONNECT</div>

      <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--amber)', marginBottom: '1rem' }}>
          07 — Contact
        </p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 700, color: 'var(--cream)', marginBottom: '1.5rem', lineHeight: 1.1 }}>
          Let's talk<br /><em style={{ color: 'var(--sage)' }}>ecology.</em>
        </h2>
        <p style={{ color: 'rgba(244,237,224,0.6)', lineHeight: 1.8, marginBottom: '3rem', maxWidth: '480px', margin: '0 auto 3rem' }}>
          Open to research collaborations, field opportunities, MSc/PhD positions, and conversations about conservation biology.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center', marginBottom: '3rem' }}>
          <a href="mailto:vishwamurthysvishwa2003@gmail.com" style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.75rem',
            padding: '1rem 2.5rem', background: 'var(--leaf-green)', color: 'var(--cream)',
            fontFamily: 'var(--font-mono)', fontSize: '0.85rem', letterSpacing: '0.1em',
            textTransform: 'uppercase', borderRadius: '2px',
            transition: 'background 0.3s, transform 0.2s',
          }}
          onMouseEnter={e => { e.target.style.background = 'var(--moss)'; e.target.style.transform = 'translateY(-2px)'; }}
          onMouseLeave={e => { e.target.style.background = 'var(--leaf-green)'; e.target.style.transform = 'translateY(0)'; }}>
            <span>📧</span> Send an Email
          </a>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <a href="https://www.linkedin.com/in/vishwamurthy-s-2622553b4" target="_blank" rel="noopener noreferrer" style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.75rem 1.5rem',
              border: '1px solid rgba(107,158,94,0.35)', color: 'var(--sage)',
              fontFamily: 'var(--font-mono)', fontSize: '0.8rem', letterSpacing: '0.08em',
              textTransform: 'uppercase', borderRadius: '2px',
              transition: 'border-color 0.2s, color 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--sage)'; e.currentTarget.style.color = 'var(--cream)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(107,158,94,0.35)'; e.currentTarget.style.color = 'var(--sage)'; }}>
              🔗 LinkedIn
            </a>
            <a href="tel:+91 8197982662" style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.75rem 1.5rem',
              border: '1px solid rgba(107,158,94,0.35)', color: 'var(--sage)',
              fontFamily: 'var(--font-mono)', fontSize: '0.8rem', letterSpacing: '0.08em',
              textTransform: 'uppercase', borderRadius: '2px',
              transition: 'border-color 0.2s, color 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--sage)'; e.currentTarget.style.color = 'var(--cream)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(107,158,94,0.35)'; e.currentTarget.style.color = 'var(--sage)'; }}>
              📞 +91-8197982662
            </a>
          </div>
        </div>

        {/* Divider */}
        <div style={{ width: '1px', height: '60px', background: 'linear-gradient(to bottom, rgba(107,158,94,0.3), transparent)', margin: '0 auto 2rem' }} />

        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'rgba(107,158,94,0.3)', letterSpacing: '0.1em' }}>
          © 2024 Vishwamurthy S — Ecologist & Wildlife Biologist<br />
          Davanagere, Karnataka, India
        </p>
      </div>
    </section>
  );
}
