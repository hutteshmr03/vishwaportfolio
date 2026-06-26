import React from 'react';

const fieldWork = [
  {
    id: 'kali', icon: '🦌',
    title: 'Line Transect Method — Ungulate Survey',
    location: 'Kali Tiger Reserve, Karnataka',
    org: 'Karnataka Forest Department',
    description: "Hands-on training in the standardised Line Transect method for surveying ungulate populations in one of Karnataka's premier tiger reserves. Gained field proficiency in distance sampling, species identification, and habitat assessment.",
    skills: ['Line Transect', 'Distance Sampling', 'Ungulate ID', 'Habitat Assessment'],
    type: 'Training', hasCert: false, driveLink: null,
  },
  {
    id: 'point-count', icon: '🐦',
    title: 'Point Count Survey, Mark-Capture-Recapture & Time Activity Budget Analysis',
    location: 'College of Forestry, Sirsi',
    org: 'UAS Dharwad',
    description: 'Conducted point count surveys for avifaunal diversity assessment, practiced Mark-Capture-Recapture methodology for population estimation, and performed time-activity budget analysis to understand species behavioural ecology.',
    skills: ['Point Count', 'MCR Method', 'Behavioural Ecology', 'Data Recording'],
    type: 'Academic', hasCert: true, driveLink: null,
  },
  {
    id: 'dissertation', icon: '🗺️',
    title: 'Undergraduate Dissertation — Urban Neighbourhood Green Index',
    location: 'GIS & Remote Sensing Study',
    org: 'College of Forestry, Sirsi',
    description: 'Designed and executed an independent research project using GIS and remote sensing tools to compute an Urban Neighbourhood Green Index, quantifying and mapping urban green cover and its implications for urban ecology and planning.',
    skills: ['GIS', 'Remote Sensing', 'NDVI Analysis', 'Urban Ecology', 'Research Design'],
    type: 'Research', hasCert: false, driveLink: null,
  },
];

const typeColors = {
  Training:    { bg: 'rgba(74,140,63,0.15)',  border: 'rgba(74,140,63,0.3)',  color: '#6b9e5e' },
  Academic:    { bg: 'rgba(200,146,42,0.1)',  border: 'rgba(200,146,42,0.25)', color: '#c8922a' },
  Research:    { bg: 'rgba(45,90,39,0.15)',   border: 'rgba(45,90,39,0.4)',   color: '#4a8c3f' },
};

const IconFile = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
  </svg>
);
const IconArrow = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{opacity:0.5}}>
    <path d="M7 7h10v10"/><path d="M7 17 17 7"/>
  </svg>
);

export default function FieldWork() {
  return (
    <>
      <style>{`
        .fw-section {
          padding: 7rem 2.5rem;
          background: linear-gradient(180deg, #0d1f0f 0%, #111a0e 100%);
          position: relative;
          overflow: hidden;
        }
        .fw-inner {
          max-width: 1100px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }
        .fw-label {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--amber);
          margin-bottom: 1rem;
        }
        .fw-heading {
          font-family: var(--font-display);
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 700;
          color: var(--cream);
          margin-bottom: 3rem;
        }
        .fw-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          align-items: stretch;
        }
        .fw-card {
          background: rgba(20,45,22,0.5);
          border: 1px solid rgba(107,158,94,0.15);
          border-radius: 12px;
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          transition: border-color 0.3s, transform 0.2s, box-shadow 0.3s;
          animation: fwFadeUp 0.6s ease both;
        }
        .fw-card:hover {
          border-color: rgba(107,158,94,0.4);
          transform: translateY(-4px);
          box-shadow: 0 16px 48px rgba(0,0,0,0.35);
        }
        .fw-card-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 1rem;
        }
        .fw-icon { font-size: 2rem; }
        .fw-type-badge {
          font-family: var(--font-mono);
          font-size: 0.62rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 0.22rem 0.65rem;
          border-radius: 20px;
          white-space: nowrap;
        }
        .fw-title {
          font-family: var(--font-display);
          font-size: 1.02rem;
          font-weight: 700;
          color: var(--cream);
          line-height: 1.4;
          margin-bottom: 0.4rem;
        }
        .fw-location {
          font-family: var(--font-mono);
          font-size: 0.7rem;
          color: var(--moss);
          margin-bottom: 0.2rem;
        }
        .fw-org {
          font-family: var(--font-mono);
          font-size: 0.7rem;
          color: rgba(107,158,94,0.45);
        }
        .fw-desc {
          font-size: 0.875rem;
          color: rgba(244,237,224,0.62);
          line-height: 1.75;
          flex-grow: 1;
          margin: 0;
        }
        .fw-skills {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
        }
        .fw-skill {
          font-family: var(--font-mono);
          font-size: 0.62rem;
          letter-spacing: 0.05em;
          color: var(--moss);
          background: rgba(107,158,94,0.08);
          border: 1px solid rgba(107,158,94,0.15);
          padding: 0.22rem 0.6rem;
          border-radius: 20px;
        }
        .fw-cert-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
          padding: 0.75rem 1.3rem;
          background: none;
          border: 1px solid rgba(107,158,94,0.35);
          color: var(--sage);
          font-family: var(--font-mono);
          font-size: 0.68rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          border-radius: 8px;
          text-decoration: none;
          transition: all 0.2s;
          box-shadow: 0 2px 8px rgba(0,0,0,0.15);
          align-self: flex-start;
        }
        .fw-cert-btn:hover {
          background: rgba(107,158,94,0.12);
          border-color: var(--sage);
          color: var(--cream);
          box-shadow: 0 4px 16px rgba(107,158,94,0.2);
        }

        /* ── TABLET ── */
        @media (max-width: 900px) {
          .fw-section { padding: 5rem 1.5rem; }
          .fw-grid { grid-template-columns: 1fr; }
        }

        /* ── MOBILE ── */
        @media (max-width: 500px) {
          .fw-section { padding: 4rem 1rem; }
          .fw-card { padding: 1.25rem; border-radius: 10px; }
          .fw-title { font-size: 0.97rem; }
          .fw-cert-btn { width: 100%; justify-content: center; }
        }

        @keyframes fwFadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <section id="fieldwork" className="fw-section">
        <div className="fw-inner">
          <p className="fw-label">04 — Field &amp; Research Experience</p>
          <h2 className="fw-heading">
            Into the <em style={{ color: 'var(--sage)' }}>Wild &amp; Beyond</em>
          </h2>
          <div className="fw-grid">
            {fieldWork.map((item, idx) => {
              const tc = typeColors[item.type];
              return (
                <div key={item.id} className="fw-card" style={{ animationDelay: `${idx * 0.1}s` }}>
                  <div className="fw-card-top">
                    <div className="fw-icon">{item.icon}</div>
                    <span className="fw-type-badge" style={{ background: tc.bg, border: `1px solid ${tc.border}`, color: tc.color }}>
                      {item.type}
                    </span>
                  </div>
                  <div>
                    <div className="fw-title">{item.title}</div>
                    <div className="fw-location">📍 {item.location}</div>
                    <div className="fw-org">🏛 {item.org}</div>
                  </div>
                  <p className="fw-desc">{item.description}</p>
                  <div className="fw-skills">
                    {item.skills.map(s => <span key={s} className="fw-skill">{s}</span>)}
                  </div>
                  {item.hasCert && (
                    <a href={item.driveLink || undefined} target="_blank" rel="noopener noreferrer"
                      onClick={!item.driveLink ? e => e.preventDefault() : undefined}
                      className="fw-cert-btn"
                      style={{ opacity: item.driveLink ? 1 : 0.45, cursor: item.driveLink ? 'pointer' : 'default' }}>
                      <IconFile /> View Certificate <IconArrow />
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
