import React from 'react';

export default function About() {
  return (
    <section id="about" style={{
      padding: '7rem 2.5rem',
      background: 'linear-gradient(160deg, #0a1a0b 0%, #0d1f0f 50%, #0f1e0c 100%)',
      position: 'relative', overflow: 'hidden',
    }}>

      {/* Background texture dots */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(circle, rgba(107,158,94,0.06) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
      }} />

      {/* Large watermark */}
      <div style={{
        position: 'absolute', right: '-4rem', top: '50%', transform: 'translateY(-50%) rotate(90deg)',
        fontFamily: 'var(--font-display)', fontSize: '11rem', fontWeight: 900, fontStyle: 'italic',
        color: 'rgba(45,90,39,0.04)', whiteSpace: 'nowrap', pointerEvents: 'none', userSelect: 'none',
        letterSpacing: '-0.02em',
      }}>ABOUT</div>

      {/* Top border line */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
        background: 'linear-gradient(90deg, transparent 0%, rgba(107,158,94,0.4) 30%, rgba(200,146,42,0.3) 70%, transparent 100%)',
      }} />

      <div style={{ maxWidth: '1100px', margin: '0 auto', position: 'relative', zIndex: 1 }}>

        {/* Section label */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '5rem' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--amber)' }}>01</span>
          <div style={{ width: '32px', height: '1px', background: 'var(--amber)', opacity: 0.5 }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(107,158,94,0.6)' }}>About</span>
          <div style={{ flex: 1, height: '1px', background: 'linear-gradient(90deg, rgba(107,158,94,0.2), transparent)' }} />
        </div>

        {/* Main grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>

          {/* ════ LEFT ════ */}
          <div>
            <h2 style={{
              fontFamily: 'var(--font-display)', fontSize: 'clamp(1.9rem, 3vw, 2.7rem)',
              fontWeight: 800, lineHeight: 1.2, color: 'var(--cream)', marginBottom: '0.5rem',
            }}>
              Roaming the forest,
            </h2>
            <h2 style={{
              fontFamily: 'var(--font-display)', fontSize: 'clamp(1.9rem, 3vw, 2.7rem)',
              fontWeight: 400, fontStyle: 'italic', lineHeight: 1.2, color: 'var(--sage)', marginBottom: '2.5rem',
            }}>
              ranging the life transect.
            </h2>

            <p style={{ color: 'rgba(244,237,224,0.68)', lineHeight: 2, fontSize: '0.93rem', marginBottom: '1.2rem' }}>
              I'm Vishwamurthy S — a forestry graduate from the College of Forestry, Sirsi,
              University of Agricultural Sciences, Dharwad. My academic and field journey has taken
              me from the Western Ghats to urban green spaces, always with a notebook, binoculars,
              and a deep curiosity about how ecosystems function.
            </p>
            <p style={{ color: 'rgba(244,237,224,0.68)', lineHeight: 2, fontSize: '0.93rem', marginBottom: '3rem' }}>
              I qualified GATE Ecology and Evolution 2026 with All India Rank 48, the NCBS Wildlife
              Biology &amp; Conservation entrance exam, and attended the IISc MSc Life Sciences interview.
              My goal is to contribute to evidence-based conservation across India's biodiversity hotspots.
            </p>

            {/* Contact card */}
            <div style={{
              borderRadius: '8px', overflow: 'hidden',
              border: '1px solid rgba(107,158,94,0.2)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(107,158,94,0.1)',
              background: 'linear-gradient(145deg, rgba(13,26,14,0.95), rgba(10,20,11,0.98))',
            }}>
              {/* macOS-style header */}
              <div style={{
                padding: '0.9rem 1.6rem',
                background: 'linear-gradient(90deg, rgba(45,90,39,0.25), rgba(45,90,39,0.08))',
                borderBottom: '1px solid rgba(107,158,94,0.15)',
                display: 'flex', alignItems: 'center', gap: '0.75rem',
              }}>
                <div style={{ display: 'flex', gap: '5px' }}>
                  {['#ff5f57', '#febc2e', '#28c840'].map(c => (
                    <div key={c} style={{ width: '8px', height: '8px', borderRadius: '50%', background: c, opacity: 0.8 }} />
                  ))}
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(107,158,94,0.6)', marginLeft: '0.25rem' }}>
                  contact.info
                </span>
              </div>

              {[
                {
                  label: 'Email', value: 'vishwamurthysvishwa2003@gmail.com',
                  href: 'mailto:vishwamurthysvishwa2003@gmail.com',
                  icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>,
                },
                {
                  label: 'Phone', value: '+91 8197982662',
                  href: 'tel:+918197982662',
                  icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.07 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 17z"/></svg>,
                },
                {
                  label: 'Location', value: 'Davanagere, Karnataka, India',
                  href: 'https://maps.app.goo.gl/8zo4fmNAPZKJVpDU9',
                  icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>,
                },
              ].map((item, i, arr) => (
                <div key={item.label}
                  style={{
                    display: 'grid', gridTemplateColumns: '110px 1fr',
                    padding: '1rem 1.6rem', alignItems: 'center',
                    borderBottom: i < arr.length - 1 ? '1px solid rgba(107,158,94,0.07)' : 'none',
                    transition: 'background 0.2s',
                    cursor: item.href ? 'pointer' : 'default',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(107,158,94,0.06)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', color: 'rgba(107,158,94,0.5)' }}>
                    {item.icon}
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(107,158,94,0.55)' }}>
                      {item.label}
                    </span>
                  </div>
                  {item.href ? (
                    <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                      style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--sage)', transition: 'color 0.2s', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
                      onMouseEnter={e => e.target.style.color = 'var(--amber)'}
                      onMouseLeave={e => e.target.style.color = 'var(--sage)'}>
                      {item.value}
                    </a>
                  ) : (
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'rgba(244,237,224,0.4)' }}>{item.value}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* ════ RIGHT ════ */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

            {/* Education card */}
            <div style={{
              borderRadius: '8px', overflow: 'hidden',
              border: '1px solid rgba(107,158,94,0.2)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(107,158,94,0.1)',
              background: 'linear-gradient(145deg, rgba(13,26,14,0.95), rgba(10,20,11,0.98))',
            }}>
              <div style={{
                padding: '0.9rem 1.6rem',
                background: 'linear-gradient(90deg, rgba(200,146,42,0.15), rgba(200,146,42,0.03))',
                borderBottom: '1px solid rgba(200,146,42,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="rgba(200,146,42,0.7)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
                  </svg>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(200,146,42,0.7)' }}>
                    Education
                  </span>
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'rgba(200,146,42,0.5)' }}>2021 – 2025</span>
              </div>

              <div style={{ padding: '1.6rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--cream)', marginBottom: '0.3rem', lineHeight: 1.3 }}>
                      B.Sc. (Hons.) Forestry
                    </h3>
                    <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--sage)' }}>College of Forestry, Sirsi</p>
                    <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'rgba(244,237,224,0.35)', marginTop: '0.15rem' }}>UAS Dharwad</p>
                  </div>
                  <div style={{
                    flexShrink: 0, textAlign: 'center',
                    background: 'rgba(74,140,63,0.12)', border: '1px solid rgba(74,140,63,0.3)',
                    borderRadius: '6px', padding: '0.5rem 0.85rem',
                  }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, color: 'var(--leaf-green)', lineHeight: 1 }}>8.329</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--moss)', marginTop: '0.2rem' }}>CGPA</div>
                  </div>
                </div>

                <div style={{ height: '1px', background: 'linear-gradient(90deg, rgba(107,158,94,0.2), transparent)', margin: '1rem 0' }} />

                <div style={{
                  background: 'rgba(45,90,39,0.1)', border: '1px solid rgba(107,158,94,0.12)',
                  borderLeft: '3px solid var(--leaf-green)',
                  borderRadius: '0 4px 4px 0', padding: '0.9rem 1rem',
                }}>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--amber)', marginBottom: '0.35rem' }}>
                    Dissertation
                  </p>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.83rem', color: 'rgba(244,237,224,0.65)', lineHeight: 1.6 }}>
                    Urban Neighbourhood Green Index<br />
                    <span style={{ color: 'rgba(244,237,224,0.4)', fontSize: '0.78rem' }}>GIS &amp; Remote Sensing Study</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Languages card */}
            <div style={{
              borderRadius: '8px', overflow: 'hidden',
              border: '1px solid rgba(107,158,94,0.2)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(107,158,94,0.1)',
              background: 'linear-gradient(145deg, rgba(13,26,14,0.95), rgba(10,20,11,0.98))',
            }}>
              <div style={{
                padding: '0.9rem 1.6rem',
                background: 'linear-gradient(90deg, rgba(107,158,94,0.15), rgba(107,158,94,0.03))',
                borderBottom: '1px solid rgba(107,158,94,0.12)',
                display: 'flex', alignItems: 'center', gap: '0.6rem',
              }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="rgba(107,158,94,0.7)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>
                </svg>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(107,158,94,0.65)' }}>
                  Languages
                </span>
              </div>

              <div style={{ padding: '0.4rem 0' }}>
                {[
                  { lang: 'Kannada', level: 'Native', accent: 'var(--leaf-green)', bg: 'rgba(74,140,63,0.12)', border: 'rgba(74,140,63,0.3)' },
                  { lang: 'English', level: 'Professional', accent: 'var(--sage)', bg: 'rgba(107,158,94,0.1)', border: 'rgba(107,158,94,0.25)' },
                  { lang: 'Hindi', level: 'Conversational', accent: 'var(--moss)', bg: 'rgba(107,158,94,0.06)', border: 'rgba(107,158,94,0.15)' },
                ].map((l, i, arr) => (
                  <div key={l.lang} style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '0.85rem 1.6rem',
                    borderBottom: i < arr.length - 1 ? '1px solid rgba(107,158,94,0.07)' : 'none',
                    transition: 'background 0.2s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(107,158,94,0.05)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                      <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: l.accent, boxShadow: `0 0 6px ${l.accent}` }} />
                      <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--cream)', fontWeight: 400 }}>{l.lang}</span>
                    </div>
                    <span style={{
                      fontFamily: 'var(--font-mono)', fontSize: '0.63rem', letterSpacing: '0.1em', textTransform: 'uppercase',
                      color: l.accent, background: l.bg, border: `1px solid ${l.border}`,
                      padding: '0.2rem 0.65rem', borderRadius: '3px',
                    }}>{l.level}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Media card */}
            <div style={{
              borderRadius: '8px', overflow: 'hidden',
              border: '1px solid rgba(107,158,94,0.2)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(107,158,94,0.1)',
              background: 'linear-gradient(145deg, rgba(13,26,14,0.95), rgba(10,20,11,0.98))',
            }}>
              <div style={{
                padding: '0.9rem 1.6rem',
                background: 'linear-gradient(90deg, rgba(107,158,94,0.15), rgba(107,158,94,0.03))',
                borderBottom: '1px solid rgba(107,158,94,0.12)',
                display: 'flex', alignItems: 'center', gap: '0.6rem',
              }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="rgba(107,158,94,0.7)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                </svg>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(107,158,94,0.65)' }}>
                  Social
                </span>
              </div>

              {/* LinkedIn */}
              <a href="https://www.linkedin.com/in/vishwamurthy-s-2622553b4" target="_blank" rel="noopener noreferrer"
                style={{
                  display: 'flex', alignItems: 'center', gap: '1.2rem',
                  padding: '1.1rem 1.6rem',
                  borderBottom: '1px solid rgba(107,158,94,0.07)',
                  textDecoration: 'none', transition: 'background 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(107,158,94,0.06)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                <div style={{
                  width: '36px', height: '36px', borderRadius: '8px', flexShrink: 0,
                  background: 'linear-gradient(135deg, #0077b5, #005582)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(0,119,181,0.3)',
                }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                    <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
                  </svg>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.08em', color: 'var(--sage)', marginBottom: '0.15rem' }}>LinkedIn</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'rgba(244,237,224,0.35)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    linkedin.com/in/vishwamurthy-s
                  </div>
                </div>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(107,158,94,0.35)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 7h10v10"/><path d="M7 17 17 7"/>
                </svg>
              </a>

              {/* Instagram */}
              <a href="https://www.instagram.com/vishwamurthy_s_/" target="_blank" rel="noopener noreferrer"
                style={{
                  display: 'flex', alignItems: 'center', gap: '1.2rem',
                  padding: '1.1rem 1.6rem',
                  textDecoration: 'none', transition: 'background 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(107,158,94,0.06)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                <div style={{
                  width: '36px', height: '36px', borderRadius: '8px', flexShrink: 0,
                  background: 'linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(220,39,67,0.3)',
                }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                  </svg>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.08em', color: 'var(--sage)', marginBottom: '0.15rem' }}>Instagram</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'rgba(244,237,224,0.35)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    @vishwamurthy_s_
                  </div>
                </div>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(107,158,94,0.35)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 7h10v10"/><path d="M7 17 17 7"/>
                </svg>
              </a>
            </div>

          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          section > div:last-child > div:last-child { grid-template-columns: 1fr !important; gap: 2rem !important; }
        }
      `}</style>
    </section>
  );
}