import React from 'react';

export default function About() {
  return (
    <>
      <style>{`
        .ab-section {
          padding: 6rem 2.5rem;
          background: linear-gradient(160deg,#0a1a0b 0%,#0d1f0f 50%,#0f1e0c 100%);
          position: relative; overflow: hidden;
        }
        .ab-dots {
          position: absolute; inset: 0; pointer-events: none;
          background-image: radial-gradient(circle,rgba(107,158,94,0.06) 1px,transparent 1px);
          background-size: 28px 28px;
        }
        .ab-topline {
          position: absolute; top: 0; left: 0; right: 0; height: 1px;
          background: linear-gradient(90deg,transparent 0%,rgba(107,158,94,0.4) 30%,rgba(200,146,42,0.3) 70%,transparent 100%);
        }
        .ab-inner { max-width: 1100px; margin: 0 auto; position: relative; z-index: 1; }
        .ab-meta {
          display: flex; align-items: center; gap: 1rem;
          margin-bottom: 4rem; flex-wrap: wrap;
        }
        .ab-meta-n { font-family: var(--font-mono); font-size: 0.7rem; letter-spacing: 0.25em; text-transform: uppercase; color: var(--amber); }
        .ab-meta-d { width: 32px; height: 1px; background: var(--amber); opacity: 0.5; }
        .ab-meta-l { font-family: var(--font-mono); font-size: 0.7rem; letter-spacing: 0.25em; text-transform: uppercase; color: rgba(107,158,94,0.6); }
        .ab-meta-line { flex: 1; height: 1px; background: linear-gradient(90deg,rgba(107,158,94,0.2),transparent); }
        .ab-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem; align-items: start;
        }
        .ab-h1 { font-family: var(--font-display); font-size: clamp(1.7rem,3vw,2.6rem); font-weight: 800; line-height: 1.2; color: var(--cream); }
        .ab-h2 { font-family: var(--font-display); font-size: clamp(1.7rem,3vw,2.6rem); font-weight: 400; font-style: italic; line-height: 1.2; color: var(--sage); margin-bottom: 2rem; }
        .ab-p { color: rgba(244,237,224,0.68); line-height: 2; font-size: 0.93rem; margin-bottom: 1.2rem; }
        .ab-card {
          border-radius: 8px; overflow: hidden;
          border: 1px solid rgba(107,158,94,0.2);
          background: linear-gradient(145deg,rgba(13,26,14,0.95),rgba(10,20,11,0.98));
          margin-bottom: 1.25rem;
        }
        .ab-card-hd {
          padding: 0.9rem 1.4rem;
          border-bottom: 1px solid rgba(107,158,94,0.12);
          display: flex; align-items: center; gap: 0.75rem;
          background: linear-gradient(90deg,rgba(45,90,39,0.2),rgba(45,90,39,0.05));
        }
        .ab-dots-mac { display: flex; gap: 5px; }
        .ab-mac-dot { width: 8px; height: 8px; border-radius: 50%; opacity: 0.8; }
        .ab-card-label { font-family: var(--font-mono); font-size: 0.68rem; letter-spacing: 0.15em; text-transform: uppercase; color: rgba(107,158,94,0.6); }
        .ab-row {
          display: grid; grid-template-columns: 110px 1fr;
          padding: 0.9rem 1.4rem; align-items: center;
          border-bottom: 1px solid rgba(107,158,94,0.07);
          transition: background 0.2s; cursor: pointer;
        }
        .ab-row:last-child { border-bottom: none; }
        .ab-row:hover { background: rgba(107,158,94,0.06); }
        .ab-row-key { display: flex; align-items: center; gap: 0.5rem; color: rgba(107,158,94,0.55); font-family: var(--font-mono); font-size: 0.65rem; letter-spacing: 0.1em; text-transform: uppercase; }
        .ab-row-val { font-family: var(--font-mono); font-size: 0.82rem; color: var(--cream); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .ab-row-val a { color: var(--sage); }
        .ab-edu-card {
          border-radius: 8px; overflow: hidden;
          border: 1px solid rgba(200,146,42,0.2);
          background: linear-gradient(145deg,rgba(18,14,5,0.95),rgba(12,10,4,0.98));
          margin-bottom: 1.25rem;
        }
        .ab-edu-hd {
          padding: 0.9rem 1.4rem;
          background: linear-gradient(90deg,rgba(92,61,30,0.3),rgba(92,61,30,0.05));
          border-bottom: 1px solid rgba(200,146,42,0.15);
          display: flex; align-items: center; justify-content: space-between;
        }
        .ab-edu-tag { display: flex; align-items: center; gap: 0.5rem; font-family: var(--font-mono); font-size: 0.68rem; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(200,146,42,0.7); }
        .ab-edu-year { font-family: var(--font-mono); font-size: 0.68rem; color: rgba(200,146,42,0.5); }
        .ab-edu-body { padding: 1.4rem; }
        .ab-edu-main { display: flex; align-items: flex-start; justify-content: space-between; gap: 1rem; margin-bottom: 1rem; flex-wrap: wrap; }
        .ab-edu-deg { font-family: var(--font-display); font-size: 1.2rem; font-weight: 700; color: var(--cream); line-height: 1.3; }
        .ab-cgpa-box { background: rgba(200,146,42,0.12); border: 1px solid rgba(200,146,42,0.25); border-radius: 8px; padding: 0.6rem 1rem; text-align: center; flex-shrink: 0; }
        .ab-cgpa-n { font-family: var(--font-display); font-size: 1.4rem; font-weight: 700; color: var(--leaf-green); line-height: 1; }
        .ab-cgpa-l { font-family: var(--font-mono); font-size: 0.6rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--moss); margin-top: 0.2rem; }
        .ab-edu-school { font-family: var(--font-mono); font-size: 0.78rem; color: var(--sage); margin-bottom: 0.15rem; }
        .ab-edu-univ { font-family: var(--font-mono); font-size: 0.72rem; color: rgba(107,158,94,0.5); margin-bottom: 1rem; }
        .ab-diss { border-left: 2px solid var(--leaf-green); padding: 0.75rem 1rem; background: rgba(74,140,63,0.05); border-radius: 0 4px 4px 0; }
        .ab-diss-tag { font-family: var(--font-mono); font-size: 0.62rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--amber); margin-bottom: 0.3rem; }
        .ab-diss-title { font-size: 0.875rem; color: var(--cream); font-weight: 500; }
        .ab-diss-sub { font-family: var(--font-mono); font-size: 0.72rem; color: rgba(244,237,224,0.4); margin-top: 0.15rem; }
        .ab-lang-card {
          border-radius: 8px; overflow: hidden;
          border: 1px solid rgba(107,158,94,0.2);
          background: linear-gradient(145deg,rgba(13,26,14,0.95),rgba(10,20,11,0.98));
          margin-bottom: 1.25rem;
        }
        .ab-lang-hd {
          padding: 0.9rem 1.4rem;
          background: linear-gradient(90deg,rgba(107,158,94,0.12),rgba(107,158,94,0.02));
          border-bottom: 1px solid rgba(107,158,94,0.12);
          display: flex; align-items: center; gap: 0.6rem;
          font-family: var(--font-mono); font-size: 0.68rem; letter-spacing: 0.15em; text-transform: uppercase; color: rgba(107,158,94,0.65);
        }
        .ab-lang-row {
          display: flex; align-items: center; justify-content: space-between;
          padding: 0.85rem 1.4rem;
          border-bottom: 1px solid rgba(107,158,94,0.07);
          transition: background 0.2s;
        }
        .ab-lang-row:last-child { border-bottom: none; }
        .ab-lang-row:hover { background: rgba(107,158,94,0.05); }
        .ab-lang-name { display: flex; align-items: center; gap: 0.8rem; font-size: 0.9rem; color: var(--cream); }
        .ab-lang-dot { width: 6px; height: 6px; border-radius: 50%; }
        .ab-lang-badge { font-family: var(--font-mono); font-size: 0.62rem; letter-spacing: 0.1em; text-transform: uppercase; padding: 0.2rem 0.65rem; border-radius: 3px; }
        .ab-social-card {
          border-radius: 8px; overflow: hidden;
          border: 1px solid rgba(107,158,94,0.2);
          background: linear-gradient(145deg,rgba(13,26,14,0.95),rgba(10,20,11,0.98));
        }
        .ab-social-hd {
          padding: 0.9rem 1.4rem;
          background: linear-gradient(90deg,rgba(107,158,94,0.12),rgba(107,158,94,0.02));
          border-bottom: 1px solid rgba(107,158,94,0.12);
          display: flex; align-items: center; gap: 0.6rem;
          font-family: var(--font-mono); font-size: 0.68rem; letter-spacing: 0.15em; text-transform: uppercase; color: rgba(107,158,94,0.65);
        }
        .ab-social-link {
          display: flex; align-items: center; gap: 1.2rem;
          padding: 1rem 1.4rem;
          border-bottom: 1px solid rgba(107,158,94,0.07);
          transition: background 0.2s;
        }
        .ab-social-link:last-child { border-bottom: none; }
        .ab-social-link:hover { background: rgba(107,158,94,0.06); }
        .ab-social-icon { width: 36px; height: 36px; border-radius: 8px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
        .ab-social-info { flex: 1; min-width: 0; }
        .ab-social-name { font-family: var(--font-mono); font-size: 0.72rem; color: var(--sage); margin-bottom: 0.15rem; }
        .ab-social-handle { font-family: var(--font-mono); font-size: 0.7rem; color: rgba(244,237,224,0.35); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

        @media (max-width: 900px) {
          .ab-section { padding: 5rem 1.5rem; }
          .ab-grid { grid-template-columns: 1fr; gap: 2.5rem; }
          .ab-meta { margin-bottom: 2.5rem; }
        }
        @media (max-width: 480px) {
          .ab-section { padding: 4rem 1rem; }
          .ab-row { grid-template-columns: 90px 1fr; padding: 0.8rem 1rem; }
          .ab-row-val { font-size: 0.75rem; }
          .ab-card-hd, .ab-edu-hd, .ab-lang-hd, .ab-social-hd { padding: 0.8rem 1rem; }
          .ab-edu-body { padding: 1rem; }
          .ab-edu-deg { font-size: 1.05rem; }
          .ab-cgpa-n { font-size: 1.2rem; }
          .ab-social-link { padding: 0.9rem 1rem; }
        }
      `}</style>

      <section id="about" className="ab-section">
        <div className="ab-dots" />
        <div className="ab-topline" />
        <div className="ab-inner">
          <div className="ab-meta">
            <span className="ab-meta-n">01</span>
            <div className="ab-meta-d" />
            <span className="ab-meta-l">About</span>
            <div className="ab-meta-line" />
          </div>
          <div className="ab-grid">
            {/* LEFT */}
            <div>
              <h2 className="ab-h1">Roaming the forest,</h2>
              <h2 className="ab-h2">ranging the life transect.</h2>
              <p className="ab-p">I'm Vishwamurthy S — a forestry graduate from the College of Forestry, Sirsi, University of Agricultural Sciences, Dharwad. My academic and field journey has taken me from the Western Ghats to urban green spaces, always with a notebook, binoculars, and a deep curiosity about how ecosystems function.</p>
              <p className="ab-p" style={{marginBottom:'2.5rem'}}>I qualified GATE Ecology and Evolution 2026 with All India Rank 48, the NCBS Wildlife Biology &amp; Conservation entrance exam, and attended the IISc MSc Life Sciences interview. My goal is to contribute to evidence-based conservation across India's biodiversity hotspots.</p>

              {/* Contact card */}
              <div className="ab-card">
                <div className="ab-card-hd">
                  <div className="ab-dots-mac">
                    {['#ff5f57','#febc2e','#28c840'].map(c=><div key={c} className="ab-mac-dot" style={{background:c}}/>)}
                  </div>
                  <span className="ab-card-label">contact.info</span>
                </div>
                {[
                  {label:'Email',value:'vishwamurthysvishwa2003@gmail.com',href:'mailto:vishwamurthysvishwa2003@gmail.com'},
                  {label:'Phone',value:'+91 8197982662',href:'tel:+918197982662'},
                  {label:'Location',value:'Davanagere, Karnataka, India',href:'https://maps.app.goo.gl/8zo4fmNAPZKJVpDU9'},
                ].map((item,i,arr)=>(
                  <div key={item.label} className="ab-row" style={{borderBottom:i<arr.length-1?'1px solid rgba(107,158,94,0.07)':'none'}}>
                    <div className="ab-row-key">{item.label}</div>
                    <div className="ab-row-val">
                      <a href={item.href} target={item.href.startsWith('http')?'_blank':undefined} rel="noopener noreferrer" style={{color:'var(--sage)'}}>{item.value}</a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT */}
            <div>
              {/* Education */}
              <div className="ab-edu-card">
                <div className="ab-edu-hd">
                  <span className="ab-edu-tag">🎓 Education</span>
                  <span className="ab-edu-year">2021 – 2025</span>
                </div>
                <div className="ab-edu-body">
                  <div className="ab-edu-main">
                    <div>
                      <div className="ab-edu-deg">B.Sc. (Hons.) Forestry</div>
                      <div className="ab-edu-school">College of Forestry, Sirsi</div>
                      <div className="ab-edu-univ">UAS Dharwad</div>
                    </div>
                    <div className="ab-cgpa-box">
                      <div className="ab-cgpa-n">8.329</div>
                      <div className="ab-cgpa-l">CGPA</div>
                    </div>
                  </div>
                  <div className="ab-diss">
                    <div className="ab-diss-tag">Dissertation</div>
                    <div className="ab-diss-title">Urban Neighbourhood Green Index</div>
                    <div className="ab-diss-sub">GIS &amp; Remote Sensing Study</div>
                  </div>
                </div>
              </div>

              {/* Languages */}
              <div className="ab-lang-card">
                <div className="ab-lang-hd">🌐 Languages</div>
                {[
                  {lang:'Kannada',level:'Native',accent:'var(--leaf-green)',bg:'rgba(74,140,63,0.12)',border:'rgba(74,140,63,0.3)'},
                  {lang:'English',level:'Professional',accent:'var(--sage)',bg:'rgba(107,158,94,0.1)',border:'rgba(107,158,94,0.25)'},
                  {lang:'Hindi',level:'Conversational',accent:'var(--moss)',bg:'rgba(107,158,94,0.06)',border:'rgba(107,158,94,0.15)'},
                ].map(l=>(
                  <div key={l.lang} className="ab-lang-row">
                    <div className="ab-lang-name">
                      <div className="ab-lang-dot" style={{background:l.accent,boxShadow:`0 0 6px ${l.accent}`}}/>
                      {l.lang}
                    </div>
                    <span className="ab-lang-badge" style={{color:l.accent,background:l.bg,border:`1px solid ${l.border}`}}>{l.level}</span>
                  </div>
                ))}
              </div>

              {/* Social */}
              <div className="ab-social-card">
                <div className="ab-social-hd">🌐 Social</div>
                <a href="https://www.linkedin.com/in/vishwamurthy-s-2622553b4" target="_blank" rel="noopener noreferrer" className="ab-social-link">
                  <div className="ab-social-icon" style={{background:'linear-gradient(135deg,#0077b5,#005582)',boxShadow:'0 4px 12px rgba(0,119,181,0.3)'}}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                  </div>
                  <div className="ab-social-info">
                    <div className="ab-social-name">LinkedIn</div>
                    <div className="ab-social-handle">linkedin.com/in/vishwamurthy-s</div>
                  </div>
                </a>
                <a href="https://www.instagram.com/vishwamurthy_s_/" target="_blank" rel="noopener noreferrer" className="ab-social-link">
                  <div className="ab-social-icon" style={{background:'linear-gradient(135deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)',boxShadow:'0 4px 12px rgba(220,39,67,0.3)'}}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                  </div>
                  <div className="ab-social-info">
                    <div className="ab-social-name">Instagram</div>
                    <div className="ab-social-handle">@vishwamurthy_s_</div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
