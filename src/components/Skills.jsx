import React from 'react';

const skillGroups = [
  {
    category: 'Field Survey Methods',
    icon: '🌿',
    skills: [
      { name: 'Bird Watching', level: 100 },
      { name: 'Line Transect Method', level: 90 },
      { name: 'Mark-Capture-Recapture', level: 85 },
      { name: 'Point Count Survey', level: 80 },
    ],
  },
  {
    category: 'Data & Analysis',
    icon: '📊',
    skills: [
      { name: 'Basic Statistics', level: 90 },
      { name: 'Ecological Data Analysis', level: 85 },
      { name: 'GIS & Remote Sensing', level: 75 },
      { name: 'Biodiversity Indices', level: 70 },
    ],
  },
  {
    category: 'Software & Tools',
    icon: '💻',
    skills: [
      { name: 'Microsoft Word & Excel', level: 85 },
      { name: 'Microsoft PowerPoint', level: 85 },
      { name: 'Adobe Illustrator', level: 70 },
      { name: 'Wondershare Filmora', level: 65 },
    ],
  },
];

const interpersonal = [
  { name: 'Leadership', icon: '🎯' },
  { name: 'Inquistive', icon: '🧠' },
  { name: 'Teamwork', icon: '🤝' },
  { name: 'Adaptability', icon: '🌱' },
  { name: 'Communicative', icon: '💬' },
  { name: 'Report Writing', icon: '✍️ ' },
  { name: 'Public Speaking', icon: '🎤' },
  { name: 'Field Team Coordination', icon: '👥' },
  { icon: '🧠', name: 'Critical Thinking' },
  { icon: '⚡', name: 'Problem Solving' },
];

export default function Skills() {
  return (
    <section id="skills" style={{
      padding: '7rem 2.5rem',
      background: 'linear-gradient(180deg, #0d1f0f 0%, #0a1a0b 100%)',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div style={{ marginBottom: '4rem' }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--amber)', marginBottom: '1rem' }}>
            06 — Skills & Tools
          </p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: 'var(--cream)' }}>
            Expertise &amp; <em style={{ color: 'var(--sage)' }}>Toolkit</em>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', marginBottom: '3rem' }}>
          {skillGroups.map((group, gi) => (
            <div key={group.category} style={{
              background: 'rgba(45,90,39,0.08)', border: '1px solid rgba(107,158,94,0.15)',
              borderRadius: '4px', padding: '2rem',
              animation: `fadeUp 0.6s ${gi * 0.15}s ease both`,
            }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '0.75rem' }}>{group.icon}</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', color: 'var(--sage)', marginBottom: '1.5rem' }}>
                {group.category}
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {group.skills.map(skill => (
                  <div key={skill.name}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                      <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--cream)' }}>{skill.name}</span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--moss)' }}>{skill.level}%</span>
                    </div>
                    <div style={{ height: '4px', background: 'rgba(107,158,94,0.12)', borderRadius: '2px', overflow: 'hidden' }}>
                      <div style={{
                        height: '100%', width: `${skill.level}%`,
                        background: 'linear-gradient(90deg, var(--forest-green), var(--leaf-green))',
                        borderRadius: '2px',
                        transition: 'width 1.2s ease',
                      }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Interpersonal skills */}
        <div style={{
          background: 'rgba(45,90,39,0.06)', border: '1px solid rgba(107,158,94,0.12)',
          borderRadius: '4px', padding: '2rem',
        }}>
          <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--moss)', marginBottom: '1.5rem' }}>
            Interpersonal Skills
          </h3>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {interpersonal.map(item => (
              <div key={item.name} style={{
                display: 'flex', alignItems: 'center', gap: '0.6rem',
                background: 'rgba(107,158,94,0.08)', border: '1px solid rgba(107,158,94,0.2)',
                borderRadius: '2px', padding: '0.6rem 1.2rem',
                fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--cream)',
                transition: 'background 0.2s, border-color 0.2s',
                cursor: 'default',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(107,158,94,0.16)'; e.currentTarget.style.borderColor = 'rgba(107,158,94,0.4)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(107,158,94,0.08)'; e.currentTarget.style.borderColor = 'rgba(107,158,94,0.2)'; }}>
                <span>{item.icon}</span>
                {item.name}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeUp { from {opacity:0;transform:translateY(20px);} to {opacity:1;transform:translateY(0);} }
        @media (max-width: 900px) {
          section > div > div:nth-child(2) { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 768px) {
          section > div > div:nth-child(2) { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
