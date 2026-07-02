import React from 'react';

const achievements = [
  {
    id: 'gate',
    rank: '01',
    title: 'GATE Ecology & Evolution (EY) — 2026',
    highlight: 'AIR 48',
    description: 'Achieved All India Rank 48 in GATE Ecology and Evolution, demonstrating exceptional command over ecological principles, evolutionary biology, and environmental science.',
    tag: 'National Exam',
    hasCert: true,
    driveLink: 'https://drive.google.com/file/d/1c3TvbrBibxp3z4zhRTtQZZ01Rmf2TvV9/view?usp=drivesdk',
  },
  {
    id: 'ncbs',
    rank: '02',
    title: 'NCBS Wildlife Biology & Conservation',
    highlight: 'Qualified',
    description: 'Successfully qualified the National Centre for Biological Sciences entrance examination for the Wildlife Biology & Conservation programme (2025-26).',
    tag: 'Entrance Exam',
    hasCert: true,
    driveLink: 'https://drive.google.com/file/d/1tlSuz03EIaTr8TUqg9cdBqyIsP9fBh4m/view?usp=drivesdk',
  },
  {
    id: 'iisc',
    rank: '03',
    title: 'IISc Bengaluru — MSc Life Sciences & PhD Ecological Sciences',
    highlight: 'Interview',
    description: "Attended the interview for MSc Life Sciences and PhD Ecological Sciences at the Indian Institute of Science, Bengaluru — one of India's most prestigious research institutions.",
    tag: 'Research Institute',
    hasCert: false,
    driveLink: null,
  },
];

const IconCheck = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);
const IconFile = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
  </svg>
);
const IconArrow = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 7h10v10"/><path d="M7 17 17 7"/>
  </svg>
);

export default function Achievements() {
  return (
    <>
      <style>{`
        .ach-section {
          padding: 7rem 2.5rem;
          background: linear-gradient(180deg, #111a0e 0%, #0d1f0f 100%);
          position: relative;
          overflow: hidden;
        }
        .ach-watermark {
          position: absolute;
          left: -3rem; top: 50%;
          transform: translateY(-50%) rotate(-90deg);
          font-family: var(--font-display);
          font-size: 8rem;
          font-weight: 900;
          font-style: italic;
          color: rgba(45,90,39,0.06);
          white-space: nowrap;
          pointer-events: none;
          user-select: none;
        }
        .ach-inner {
          max-width: 1100px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }
        .ach-meta {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 2rem;
          flex-wrap: wrap;
        }
        .ach-meta-num {
          font-family: var(--font-mono);
          font-size: 0.7rem;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: var(--amber);
        }
        .ach-meta-dash {
          width: 32px; height: 1px;
          background: var(--amber);
          opacity: 0.5;
        }
        .ach-meta-label {
          font-family: var(--font-mono);
          font-size: 0.7rem;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: rgba(107,158,94,0.6);
        }
        .ach-meta-line {
          flex: 1; height: 1px;
          background: linear-gradient(90deg, rgba(107,158,94,0.2), transparent);
        }
        .ach-heading {
          font-family: var(--font-display);
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 700;
          color: var(--cream);
          margin-bottom: 3rem;
        }
        .ach-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .ach-card {
          background: linear-gradient(145deg, rgba(13,26,14,0.95), rgba(10,20,11,0.98));
          border: 1px solid rgba(107,158,94,0.15);
          border-radius: 12px;
          padding: 2rem 2rem 2rem 2rem;
          display: grid;
          grid-template-columns: 90px 1fr auto;
          gap: 2rem;
          align-items: center;
          box-shadow: 0 8px 32px rgba(0,0,0,0.3);
          transition: border-color 0.3s, transform 0.2s, box-shadow 0.3s;
          animation: achFadeUp 0.6s ease both;
        }
        .ach-card:hover {
          border-color: rgba(107,158,94,0.4);
          transform: translateY(-3px);
          box-shadow: 0 16px 48px rgba(0,0,0,0.4), 0 0 0 1px rgba(107,158,94,0.1);
        }
        .ach-rank {
          font-family: var(--font-display);
          font-size: 4rem;
          font-weight: 900;
          color: rgba(107,158,94,0.08);
          line-height: 1;
          user-select: none;
          text-align: center;
        }
        .ach-tags {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.6rem;
          flex-wrap: wrap;
        }
        .ach-tag {
          font-family: var(--font-mono);
          font-size: 0.65rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--amber);
          background: rgba(200,146,42,0.1);
          border: 1px solid rgba(200,146,42,0.25);
          padding: 0.2rem 0.65rem;
          border-radius: 20px;
        }
        .ach-highlight {
          font-family: var(--font-mono);
          font-size: 0.78rem;
          font-weight: 600;
          color: var(--leaf-green);
          display: flex;
          align-items: center;
          gap: 0.3rem;
        }
        .ach-title {
          font-family: var(--font-display);
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--cream);
          margin-bottom: 0.5rem;
          line-height: 1.3;
        }
        .ach-desc {
          font-size: 0.875rem;
          color: rgba(244,237,224,0.55);
          line-height: 1.75;
          margin: 0;
        }
        .ach-cert-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
          padding: 0.8rem 1.4rem;
          background: none;
          border: 1px solid rgba(107,158,94,0.35);
          color: var(--sage);
          font-family: var(--font-mono);
          font-size: 0.7rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          border-radius: 8px;
          text-decoration: none;
          white-space: nowrap;
          transition: all 0.2s;
          box-shadow: 0 2px 8px rgba(0,0,0,0.2);
          flex-shrink: 0;
        }
        .ach-cert-btn:hover {
          background: rgba(107,158,94,0.12);
          border-color: var(--sage);
          color: var(--cream);
          box-shadow: 0 4px 16px rgba(107,158,94,0.2);
        }

        /* ── TABLET ── */
        @media (max-width: 900px) {
          .ach-section { padding: 5rem 1.5rem; }
          .ach-card {
            grid-template-columns: 60px 1fr;
            grid-template-rows: auto auto;
            gap: 1rem 1.5rem;
          }
          .ach-rank {
            font-size: 2.8rem;
            grid-row: 1;
            grid-column: 1;
          }
          .ach-content {
            grid-row: 1;
            grid-column: 2;
          }
          .ach-cert-btn {
            grid-row: 2;
            grid-column: 1 / -1;
            justify-content: center;
          }
        }

        /* ── MOBILE ── */
        @media (max-width: 560px) {
          .ach-section { padding: 4rem 1rem; }
          .ach-card {
            grid-template-columns: 1fr;
            grid-template-rows: auto;
            gap: 1rem;
            padding: 1.4rem;
            border-radius: 10px;
          }
          .ach-rank { display: none; }
          .ach-content { grid-column: 1; }
          .ach-cert-btn {
            width: 100%;
            justify-content: center;
            grid-column: 1;
          }
          .ach-title { font-size: 1.05rem; }
          .ach-watermark { display: none; }
        }

        @keyframes achFadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <section id="achievements" className="ach-section">
        <div className="ach-watermark">ACHIEVEMENTS</div>
        <div className="ach-inner">
          <div className="ach-meta">
            <span className="ach-meta-num">03</span>
            <div className="ach-meta-dash" />
            <span className="ach-meta-label">Academic Achievements</span>
            <div className="ach-meta-line" />
          </div>
          <h2 className="ach-heading">
            Milestones &amp; <em style={{ color: 'var(--sage)' }}>Qualifications</em>
          </h2>
          <div className="ach-list">
            {achievements.map((item, idx) => (
              <div key={item.id} className="ach-card" style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className="ach-rank">{item.rank}</div>
                <div className="ach-content">
                  <div className="ach-tags">
                    <span className="ach-tag">{item.tag}</span>
                    <span className="ach-highlight"><IconCheck /> {item.highlight}</span>
                  </div>
                  <h3 className="ach-title">{item.title}</h3>
                  <p className="ach-desc">{item.description}</p>
                </div>
                {item.hasCert && (
                  <a href={item.driveLink} target="_blank" rel="noopener noreferrer" className="ach-cert-btn">
                    <IconFile /> View Certificate <IconArrow />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
