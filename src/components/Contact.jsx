import React from 'react';

export default function Contact() {
  return (
    <>
      <style>{`
        .ct-section {
          padding: 6rem 2.5rem 4rem;
          background: linear-gradient(180deg,#0a1a0b 0%,#060f07 100%);
          position: relative; overflow: hidden;
        }
        .ct-inner { max-width: 660px; margin: 0 auto; text-align: center; position: relative; z-index: 1; }
        .ct-label { font-family: var(--font-mono); font-size: 0.75rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--amber); margin-bottom: 1rem; }
        .ct-heading { font-family: var(--font-display); font-size: clamp(2.2rem,5vw,4rem); font-weight: 700; color: var(--cream); margin-bottom: 1.5rem; line-height: 1.1; }
        .ct-sub { color: rgba(244,237,224,0.6); line-height: 1.8; margin-bottom: 3rem; }
        .ct-actions { display: flex; flex-direction: column; align-items: center; gap: 1rem; margin-bottom: 3rem; }
        .ct-email {
          display: inline-flex; align-items: center; gap: 0.75rem;
          padding: 1rem 2.5rem;
          background: var(--leaf-green); color: var(--cream);
          font-family: var(--font-mono); font-size: 0.85rem;
          letter-spacing: 0.1em; text-transform: uppercase;
          border-radius: 4px; transition: background 0.3s, transform 0.2s;
          width: 100%; max-width: 320px; justify-content: center;
        }
        .ct-email:hover { background: var(--moss); transform: translateY(-2px); }
        .ct-row { display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center; }
        .ct-link {
          display: inline-flex; align-items: center; gap: 0.5rem;
          padding: 0.8rem 1.5rem;
          border: 1px solid rgba(107,158,94,0.35); color: var(--sage);
          font-family: var(--font-mono); font-size: 0.78rem;
          letter-spacing: 0.08em; text-transform: uppercase;
          border-radius: 4px; transition: border-color 0.2s, color 0.2s;
        }
        .ct-link:hover { border-color: var(--sage); color: var(--cream); }
        .ct-divider { width: 1px; height: 60px; background: linear-gradient(to bottom,rgba(107,158,94,0.3),transparent); margin: 0 auto 2rem; }
        .ct-foot { font-family: var(--font-mono); font-size: 0.7rem; color: rgba(107,158,94,0.3); letter-spacing: 0.1em; line-height: 1.8; }

        @media (max-width: 480px) {
          .ct-section { padding: 4rem 1rem 3rem; }
          .ct-email { padding: 1rem; width: 100%; max-width: 100%; }
          .ct-row { flex-direction: column; align-items: stretch; }
          .ct-link { justify-content: center; }
        }
      `}</style>

      <section id="contact" className="ct-section">
        <div className="ct-inner">
          <p className="ct-label">07 — Contact</p>
          <h2 className="ct-heading">Let's talk<br /><em style={{color:'var(--sage)'}}>ecology.</em></h2>
          <p className="ct-sub">Open to research collaborations, field opportunities, MSc/PhD positions, and conversations about conservation biology.</p>
          <div className="ct-actions">
            <a href="mailto:vishwamurthysvishwa2003@gmail.com" className="ct-email">📧 Send an Email</a>
            <div className="ct-row">
              <a href="https://www.linkedin.com/in/vishwamurthy-s-2622553b4" target="_blank" rel="noopener noreferrer" className="ct-link">🔗 LinkedIn</a>
              <a href="tel:+918197982662" className="ct-link">📞 +91-8197982662</a>
            </div>
          </div>
          <div className="ct-divider" />
          <p className="ct-foot">© 2024 Vishwamurthy S — Ecologist &amp; Wildlife Biologist<br />Davanagere, Karnataka, India</p>
        </div>
      </section>
    </>
  );
}
