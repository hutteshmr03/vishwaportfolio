import React from 'react';

const awards = [
  {
    id: 'ltm', icon: '🐒',
    title: 'Lion-Tailed Macaque Population Assessment 2022',
    role: 'Volunteer',
    location: 'Sharavathi Valley LTM Sanctuary, Central Western Ghats, Karnataka',
    description: 'Volunteered in the Lion-Tailed Macaque (LTM) population assessment — an endangered primate species — in the Sharavathi Valley Sanctuary. Participated in standardised survey protocols under expert supervision, contributing real data toward conservation monitoring of this flagship Western Ghats species.',
    tag: 'Conservation', hasCert: true,
    driveLink: 'https://drive.google.com/file/d/1cm85gK2a1J1DI9Nk1v_7hzFRSdB_ccTl/view?usp=drivesdk',
  },
  {
    id: 'bird-div', icon: '📖',
    title: 'Bird Diversity Assessment & Booklet Co-compilation',
    role: 'Co-author', location: 'Shalmala Rock Garden, Sirsi',
    description: 'Conducted systematic bird diversity surveys at the Shalmala Rock Garden and co-compiled an official booklet documenting avian species richness, habitat associations, and conservation notes for the Karnataka Forest Department.',
    tag: 'Publication', hasCert: true,
    driveLink: 'https://drive.google.com/file/d/1ys8mltVDpOz77UFOC8HGoPgrtla0CT8I/view?usp=drivesdk',
  },
  {
    id: 'kaiga', icon: '🦅',
    title: 'Kaiga Bird Marathon 2023',
    role: 'Recognised Contributor', location: 'NPCIL Environment Stewardship Program',
    description: "Recognised as a contributor in the Kaiga Bird Marathon 2023, organised under NPCIL's Environment Stewardship Program. Demonstrated sustained passion for citizen science ornithology through intensive field participation and species documentation across habitats.",
    tag: 'Citizen Science', hasCert: true,
    driveLink: 'https://drive.google.com/file/d/1HkrqxFT2nAtYe84aB9y07Gta2Y2yBc2f/view?usp=drivesdk',
  },
  {
    id: 'stats', icon: '📊',
    title: 'Basic Statistics — Online Certification',
    role: 'Certified', location: 'Coursera',
    description: 'Successfully completed a certified online course in Basic Statistics on Coursera, strengthening quantitative skills essential for ecological data analysis, population biology, and research methodology.',
    tag: 'Certification', hasCert: true,
    driveLink: 'https://drive.google.com/file/d/1vmfTzDmG6YdtJeTct1XbrgJcopiJV0LK/view?usp=drivesdk',
  },
  {
    id: 'badminton', icon: '🏸',
    title: 'University Blue in Badminton',
    role: 'Awardee', location: 'University of Agricultural Sciences, Dharwad',
    description: 'Awarded the University Blue — one of the highest athletic honours — in Badminton at UAS Dharwad. Demonstrates leadership, discipline, teamwork, and competitive spirit alongside academic and research excellence.',
    tag: 'Athletics', hasCert: true,
    driveLink: 'https://drive.google.com/file/d/1-2qTTbTZbNks6KmzR4pqVy9AAqtP1Hdu/view?usp=drivesdk',
  },
];

const tagColors = {
  Conservation:      { bg: 'rgba(74,140,63,0.15)',  border: 'rgba(74,140,63,0.3)',   color: '#6b9e5e' },
  'Citizen Science': { bg: 'rgba(200,146,42,0.1)',  border: 'rgba(200,146,42,0.25)', color: '#c8922a' },
  Certification:     { bg: 'rgba(45,90,39,0.2)',    border: 'rgba(45,90,39,0.4)',    color: '#4a8c3f' },
  Athletics:         { bg: 'rgba(92,61,30,0.25)',   border: 'rgba(92,61,30,0.4)',    color: '#d4a96a' },
  Publication:       { bg: 'rgba(92,61,30,0.3)',    border: 'rgba(92,61,30,0.5)',    color: '#d4a96a' },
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

export default function Awards() {
  return (
    <>
      <style>{`
        .aw-section {
          padding: 7rem 2.5rem;
          background: linear-gradient(180deg, #0d1f0f 0%, #111a0e 100%);
          position: relative;
          overflow: hidden;
        }
        .aw-inner {
          max-width: 1100px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }
        .aw-label {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--amber);
          margin-bottom: 1rem;
        }
        .aw-heading {
          font-family: var(--font-display);
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 700;
          color: var(--cream);
          margin-bottom: 3.5rem;
        }
        /* Timeline */
        .aw-timeline {
          position: relative;
        }
        .aw-timeline-line {
          position: absolute;
          left: 19px;
          top: 0; bottom: 0;
          width: 2px;
          background: linear-gradient(to bottom, transparent, rgba(107,158,94,0.35), transparent);
          border-radius: 2px;
        }
        .aw-list {
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
          padding-left: 60px;
        }
        .aw-item {
          position: relative;
          animation: awFadeUp 0.6s ease both;
        }
        .aw-dot {
          position: absolute;
          left: -49px;
          top: 50%;
          transform: translateY(-50%);
          width: 18px; height: 18px;
          border-radius: 50%;
          border: 2px solid var(--leaf-green);
          background: #0d1f0f;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 10px rgba(107,158,94,0.3);
        }
        .aw-dot-inner {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: var(--leaf-green);
        }
        .aw-card {
          background: rgba(20,45,22,0.6);
          border: 1px solid rgba(107,158,94,0.15);
          border-radius: 12px;
          padding: 1.75rem;
          transition: border-color 0.3s, transform 0.2s, box-shadow 0.3s;
          backdrop-filter: blur(4px);
        }
        .aw-card:hover {
          border-color: rgba(107,158,94,0.4);
          transform: translateX(4px);
          box-shadow: 0 8px 32px rgba(0,0,0,0.3), 0 0 0 1px rgba(107,158,94,0.08);
        }
        .aw-card-top {
          display: flex;
          gap: 1.25rem;
          align-items: flex-start;
          margin-bottom: 1rem;
        }
        .aw-icon {
          font-size: 2rem;
          flex-shrink: 0;
          line-height: 1;
          margin-top: 2px;
        }
        .aw-card-meta {
          flex: 1;
          min-width: 0;
        }
        .aw-badges {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          flex-wrap: wrap;
          margin-bottom: 0.5rem;
        }
        .aw-tag {
          font-family: var(--font-mono);
          font-size: 0.62rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 0.22rem 0.65rem;
          border-radius: 20px;
        }
        .aw-role {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          color: var(--leaf-green);
        }
        .aw-title {
          font-family: var(--font-display);
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--cream);
          line-height: 1.35;
          margin-bottom: 0.3rem;
        }
        .aw-location {
          font-family: var(--font-mono);
          font-size: 0.7rem;
          color: var(--moss);
        }
        .aw-desc {
          font-size: 0.875rem;
          color: rgba(244,237,224,0.6);
          line-height: 1.8;
          margin-bottom: 1.25rem;
        }
        .aw-cert-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
          padding: 0.75rem 1.4rem;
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
        }
        .aw-cert-btn:hover {
          background: rgba(107,158,94,0.12);
          border-color: var(--sage);
          color: var(--cream);
          box-shadow: 0 4px 16px rgba(107,158,94,0.2);
        }

        /* ── TABLET ── */
        @media (max-width: 768px) {
          .aw-section { padding: 5rem 1.5rem; }
          .aw-timeline-line { left: 15px; }
          .aw-list { padding-left: 44px; }
          .aw-dot { left: -37px; width: 14px; height: 14px; }
          .aw-dot-inner { width: 5px; height: 5px; }
        }

        /* ── MOBILE ── */
        @media (max-width: 500px) {
          .aw-section { padding: 4rem 1rem; }
          .aw-timeline-line { display: none; }
          .aw-list { padding-left: 0; gap: 1.25rem; }
          .aw-dot { display: none; }
          .aw-card { padding: 1.25rem; border-radius: 10px; }
          .aw-card:hover { transform: none; }
          .aw-card-top { gap: 1rem; }
          .aw-icon { font-size: 1.75rem; }
          .aw-title { font-size: 1rem; }
          .aw-cert-btn {
            width: 100%;
            justify-content: center;
          }
        }

        @keyframes awFadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <section id="awards" className="aw-section">
        <div className="aw-inner">
          <p className="aw-label">05 — Awards &amp; Achievements</p>
          <h2 className="aw-heading">
            Honours &amp; <em style={{ color: 'var(--sage)' }}>Recognition</em>
          </h2>
          <div className="aw-timeline">
            <div className="aw-timeline-line" />
            <div className="aw-list">
              {awards.map((item, idx) => {
                const tc = tagColors[item.tag];
                return (
                  <div key={item.id} className="aw-item" style={{ animationDelay: `${idx * 0.08}s` }}>
                    <div className="aw-dot"><div className="aw-dot-inner" /></div>
                    <div className="aw-card">
                      <div className="aw-card-top">
                        <div className="aw-icon">{item.icon}</div>
                        <div className="aw-card-meta">
                          <div className="aw-badges">
                            <span className="aw-tag" style={{ background: tc.bg, border: `1px solid ${tc.border}`, color: tc.color }}>
                              {item.tag}
                            </span>
                            <span className="aw-role">— {item.role}</span>
                          </div>
                          <div className="aw-title">{item.title}</div>
                          <div className="aw-location">📍 {item.location}</div>
                        </div>
                      </div>
                      <p className="aw-desc">{item.description}</p>
                      {item.hasCert && (
                        <a href={item.driveLink || undefined} target="_blank" rel="noopener noreferrer"
                          onClick={!item.driveLink ? e => e.preventDefault() : undefined}
                          className="aw-cert-btn"
                          style={{ opacity: item.driveLink ? 1 : 0.4, cursor: item.driveLink ? 'pointer' : 'default' }}>
                          <IconFile /> View Certificate <IconArrow />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
