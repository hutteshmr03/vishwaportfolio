import React from 'react';

const skillGroups = [
  { category: 'Field Survey Methods', icon: '🌿', skills: [
    {name:'Bird Watching',level:100},{name:'Line Transect Method',level:90},
    {name:'Mark-Capture-Recapture',level:85},{name:'Point Count Survey',level:80}
  ]},
  { category: 'Data & Analysis', icon: '📊', skills: [
    {name:'Basic Statistics',level:90},{name:'Ecological Data Analysis',level:85},
    {name:'GIS & Remote Sensing',level:75},{name:'Biodiversity Indices',level:70}
  ]},
  { category: 'Software & Tools', icon: '💻', skills: [
    {name:'Microsoft Word & Excel',level:85},{name:'Microsoft PowerPoint',level:85},
    {name:'Adobe Illustrator',level:70},{name:'Wondershare Filmora',level:65}
  ]},
];

const interpersonal = [
  {name:'Leadership',icon:'🎯'},{name:'Inquisitive',icon:'🧠'},{name:'Teamwork',icon:'🤝'},
  {name:'Adaptability',icon:'🌱'},{name:'Communicative',icon:'💬'},{name:'Report Writing',icon:'✍️'},
  {name:'Public Speaking',icon:'🎤'},{name:'Field Team Coordination',icon:'👥'},
  {name:'Critical Thinking',icon:'🧠'},{name:'Problem Solving',icon:'⚡'},
];

export default function Skills() {
  return (
    <>
      <style>{`
        .sk-section {
          padding: 6rem 2.5rem;
          background: linear-gradient(180deg,#0d1f0f 0%,#0a1a0b 100%);
          position: relative; overflow: hidden;
        }
        .sk-inner { max-width: 1100px; margin: 0 auto; position: relative; z-index: 1; }
        .sk-label { font-family: var(--font-mono); font-size: 0.75rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--amber); margin-bottom: 1rem; }
        .sk-heading { font-family: var(--font-display); font-size: clamp(2rem,4vw,3rem); font-weight: 700; color: var(--cream); margin-bottom: 3rem; }
        .sk-grid {
          display: grid; grid-template-columns: repeat(3,1fr);
          gap: 1.5rem; margin-bottom: 2rem;
        }
        .sk-card {
          background: rgba(45,90,39,0.08);
          border: 1px solid rgba(107,158,94,0.15);
          border-radius: 12px; padding: 1.75rem;
          transition: border-color 0.3s, transform 0.2s;
        }
        .sk-card:hover { border-color: rgba(107,158,94,0.35); transform: translateY(-3px); }
        .sk-card-icon { font-size: 1.8rem; margin-bottom: 0.75rem; }
        .sk-cat { font-family: var(--font-display); font-size: 1rem; color: var(--sage); margin-bottom: 1.5rem; font-weight: 600; }
        .sk-skill { margin-bottom: 1rem; }
        .sk-skill-row { display: flex; justify-content: space-between; margin-bottom: 0.35rem; }
        .sk-skill-name { font-size: 0.875rem; color: var(--cream); }
        .sk-skill-pct { font-family: var(--font-mono); font-size: 0.7rem; color: var(--moss); }
        .sk-bar-bg { height: 4px; background: rgba(107,158,94,0.12); border-radius: 2px; overflow: hidden; }
        .sk-bar-fill { height: 100%; border-radius: 2px; background: linear-gradient(90deg,var(--forest-green),var(--leaf-green)); }
        .sk-soft {
          background: rgba(45,90,39,0.06);
          border: 1px solid rgba(107,158,94,0.12);
          border-radius: 12px; padding: 1.75rem;
        }
        .sk-soft-title { font-family: var(--font-mono); font-size: 0.75rem; letter-spacing: 0.15em; text-transform: uppercase; color: var(--moss); margin-bottom: 1.25rem; }
        .sk-chips { display: flex; gap: 0.75rem; flex-wrap: wrap; }
        .sk-chip {
          display: flex; align-items: center; gap: 0.6rem;
          background: rgba(107,158,94,0.08);
          border: 1px solid rgba(107,158,94,0.2);
          border-radius: 8px; padding: 0.6rem 1rem;
          font-size: 0.875rem; color: var(--cream);
          transition: background 0.2s, border-color 0.2s;
          cursor: default;
        }
        .sk-chip:hover { background: rgba(107,158,94,0.16); border-color: rgba(107,158,94,0.4); }

        @media (max-width: 900px) {
          .sk-section { padding: 5rem 1.5rem; }
          .sk-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 480px) {
          .sk-section { padding: 4rem 1rem; }
          .sk-card { padding: 1.25rem; }
          .sk-soft { padding: 1.25rem; }
          .sk-chip { font-size: 0.82rem; padding: 0.5rem 0.8rem; }
        }
      `}</style>

      <section id="skills" className="sk-section">
        <div className="sk-inner">
          <p className="sk-label">06 — Skills &amp; Tools</p>
          <h2 className="sk-heading">Expertise &amp; <em style={{color:'var(--sage)'}}>Toolkit</em></h2>
          <div className="sk-grid">
            {skillGroups.map((g,gi)=>(
              <div key={g.category} className="sk-card" style={{animationDelay:`${gi*0.15}s`}}>
                <div className="sk-card-icon">{g.icon}</div>
                <div className="sk-cat">{g.category}</div>
                {g.skills.map(s=>(
                  <div key={s.name} className="sk-skill">
                    <div className="sk-skill-row">
                      <span className="sk-skill-name">{s.name}</span>
                      <span className="sk-skill-pct">{s.level}%</span>
                    </div>
                    <div className="sk-bar-bg"><div className="sk-bar-fill" style={{width:`${s.level}%`}}/></div>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className="sk-soft">
            <div className="sk-soft-title">Interpersonal Skills</div>
            <div className="sk-chips">
              {interpersonal.map(i=>(
                <div key={i.name} className="sk-chip"><span>{i.icon}</span>{i.name}</div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
