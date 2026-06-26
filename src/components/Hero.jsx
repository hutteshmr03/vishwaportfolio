import React, { useEffect, useRef } from 'react';
import profile from '../assets/profile.jpeg';

export default function Hero() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let w, h;
    const particles = [];

    function resize() {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    }

    function createParticle() {
      return {
        x: Math.random() * w, y: h + 10,
        size: Math.random() * 3 + 1,
        speedY: -(Math.random() * 0.6 + 0.2),
        speedX: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.5 + 0.1,
        life: 0, maxLife: Math.random() * 400 + 200,
      };
    }

    for (let i = 0; i < 60; i++) {
      const p = createParticle();
      p.y = Math.random() * h;
      p.life = Math.random() * p.maxLife;
      particles.push(p);
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      if (particles.length < 60) particles.push(createParticle());
      particles.forEach((p, i) => {
        p.x += p.speedX; p.y += p.speedY; p.life++;
        const fade = p.life < 40 ? p.life / 40 : p.life > p.maxLife - 40 ? (p.maxLife - p.life) / 40 : 1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(107,158,94,${p.opacity * fade})`;
        ctx.fill();
        if (p.life >= p.maxLife || p.y < -10) particles[i] = createParticle();
      });
      animId = requestAnimationFrame(draw);
    }

    resize(); draw();
    window.addEventListener('resize', resize);
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
  }, []);

  return (
    <>
      <style>{`
        .hero-section {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          overflow: hidden;
          background: linear-gradient(180deg, #0a1a0b 0%, #0d1f0f 40%, #111f0d 100%);
        }
        .hero-canvas {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }
        .hero-container {
          position: relative;
          z-index: 1;
          max-width: 1200px;
          margin: 0 auto;
          padding: 8rem 2.5rem 4rem;
          width: 100%;
          box-sizing: border-box;
        }
        .hero-grid {
          display: grid;
          grid-template-columns: 1fr 360px;
          gap: 5rem;
          align-items: center;
        }
        .hero-label {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--amber);
          margin-bottom: 1.2rem;
          animation: fadeUp 0.8s ease both;
        }
        .hero-name {
          font-family: var(--font-display);
          font-size: clamp(2.8rem, 5vw, 4.2rem);
          font-weight: 900;
          line-height: 1.05;
          color: var(--cream);
          margin-bottom: 0.3rem;
          animation: fadeUp 0.8s 0.1s ease both;
        }
        .hero-divider {
          width: 80px;
          height: 3px;
          background: linear-gradient(90deg, var(--amber), transparent);
          margin-bottom: 2rem;
          animation: fadeUp 0.8s 0.15s ease both;
        }
        .hero-bio {
          font-size: 1rem;
          color: rgba(244,237,224,0.7);
          max-width: 500px;
          line-height: 1.85;
          margin-bottom: 2.5rem;
          animation: fadeUp 0.8s 0.3s ease both;
        }
        .hero-btns {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          animation: fadeUp 0.8s 0.4s ease both;
          margin-bottom: 0;
        }
        .hero-btn-primary {
          display: inline-block;
          padding: 0.9rem 2.2rem;
          background: var(--leaf-green);
          color: var(--cream);
          font-family: var(--font-mono);
          font-size: 0.8rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          border-radius: 2px;
          text-decoration: none;
          transition: background 0.3s, transform 0.2s;
        }
        .hero-btn-primary:hover {
          background: var(--moss);
          transform: translateY(-2px);
        }
        .hero-btn-secondary {
          display: inline-block;
          padding: 0.9rem 2.2rem;
          border: 1px solid rgba(107,158,94,0.4);
          color: var(--sage);
          font-family: var(--font-mono);
          font-size: 0.8rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          border-radius: 2px;
          text-decoration: none;
          transition: border-color 0.3s, color 0.3s;
        }
        .hero-btn-secondary:hover {
          border-color: var(--sage);
          color: var(--cream);
        }
        .hero-stats {
          display: flex;
          margin-top: 3.5rem;
          border-top: 1px solid rgba(107,158,94,0.12);
          padding-top: 2rem;
          animation: fadeUp 0.8s 0.5s ease both;
        }
        .hero-stat {
          flex: 1;
          padding-right: 2rem;
        }
        .hero-stat + .hero-stat {
          padding-left: 2rem;
          border-left: 1px solid rgba(107,158,94,0.12);
        }
        .hero-stat-num {
          font-family: var(--font-display);
          font-size: 1.8rem;
          font-weight: 700;
          color: var(--amber);
          line-height: 1;
        }
        .hero-stat-label {
          font-family: var(--font-mono);
          font-size: 0.62rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--moss);
          margin-top: 0.4rem;
          line-height: 1.4;
        }
        /* Photo */
        .hero-photo-wrap {
          position: relative;
          animation: fadeUp 0.8s 0.25s ease both;
        }
        .hero-photo-dots-tr {
          position: absolute;
          top: -24px; right: -24px;
          width: 80px; height: 80px;
          background-image: radial-gradient(circle, rgba(107,158,94,0.35) 1px, transparent 1px);
          background-size: 10px 10px;
          z-index: 0;
        }
        .hero-photo-dots-bl {
          position: absolute;
          bottom: -24px; left: -24px;
          width: 80px; height: 80px;
          background-image: radial-gradient(circle, rgba(200,146,42,0.3) 1px, transparent 1px);
          background-size: 10px 10px;
          z-index: 0;
        }
        .hero-photo-shadow {
          position: absolute;
          top: 14px; left: 14px;
          width: 100%; height: 100%;
          background: linear-gradient(135deg, var(--forest-green), var(--leaf-green));
          border-radius: 6px;
          opacity: 0.5;
          z-index: 1;
        }
        .hero-photo-frame {
          position: relative;
          z-index: 2;
          border-radius: 6px;
          overflow: hidden;
          border: 1px solid rgba(107,158,94,0.4);
          box-shadow: 0 24px 60px rgba(0,0,0,0.5), 0 8px 20px rgba(0,0,0,0.3);
        }
        .hero-photo-img {
          width: 100%;
          height: 420px;
          object-fit: cover;
          object-position: center top;
          display: block;
        }
        .hero-photo-overlay {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          background: linear-gradient(to top, rgba(10,26,11,0.95) 0%, rgba(10,26,11,0.6) 50%, transparent 100%);
          padding: 2rem 1.5rem 1.2rem;
        }
        .hero-photo-role {
          font-family: var(--font-mono);
          font-size: 0.65rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--amber);
          margin-bottom: 0.3rem;
        }
        .hero-photo-name {
          font-family: var(--font-display);
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--cream);
        }
        .hero-corner {
          position: absolute;
          width: 22px; height: 22px;
          z-index: 3;
        }
        .hero-scroll {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .hero-scroll-line {
          width: 1px; height: 50px;
          background: linear-gradient(to bottom, rgba(107,158,94,0.4), transparent);
          animation: scrollPulse 2s ease infinite;
        }

        /* ── TABLET ── */
        @media (max-width: 960px) {
          .hero-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          .hero-photo-wrap {
            display: none;
          }
          .hero-name {
            font-size: clamp(2.4rem, 7vw, 3.5rem);
          }
        }

        /* ── MOBILE ── */
        @media (max-width: 600px) {
          .hero-container {
            padding: 7rem 1.25rem 3rem !important;
          }
          .hero-name {
            font-size: 2.2rem;
          }
          .hero-label {
            font-size: 0.7rem;
          }
          .hero-bio {
            font-size: 0.92rem;
            max-width: 100%;
          }
          .hero-btns {
            flex-direction: column;
          }
          .hero-btn-primary,
          .hero-btn-secondary {
            text-align: center;
            width: 100%;
            box-sizing: border-box;
            padding: 1rem;
          }
          .hero-stats {
            margin-top: 2rem;
            padding-top: 1.5rem;
          }
          .hero-stat-num {
            font-size: 1.4rem;
          }
          .hero-stat-label {
            font-size: 0.58rem;
          }
          .hero-stat {
            padding-right: 1rem;
          }
          .hero-stat + .hero-stat {
            padding-left: 1rem;
          }
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scrollPulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }
      `}</style>

      <section id="home" className="hero-section">
        <canvas ref={canvasRef} className="hero-canvas" />

        <div className="hero-container">
          <div className="hero-grid">
            {/* LEFT */}
            <div>
              <p className="hero-label">◆ Ecologist &amp; Wildlife Biologist</p>
              <h1 className="hero-name">Vishwamurthy S.</h1>
              <div className="hero-divider" />
              <p className="hero-bio">
                Aspiring ecologist with a B.Sc. (Hons.) in Forestry, GATE Ecology and Evolution AIR&nbsp;48,
                with a deep passion for wildlife biology, conservation research and Human Wildlife Conflict
                at central western ghats. I grew up in Honnali, a small town along the banks of the
                Tungabhadra River, Karnataka — shaped by the river, its otters, and a rich birdlife that
                sparked a lifelong curiosity for the natural world.
              </p>
              <div className="hero-btns">
                <a href="#fieldwork" className="hero-btn-primary">Explore Work</a>
                <a href="#contact" className="hero-btn-secondary">Get in Touch</a>
              </div>
              <div className="hero-stats">
                {[
                  { num: 'AIR 48', label: 'GATE Ecology & Evolution' },
                  { num: '8.329', label: 'CGPA' },
                  { num: '3+', label: 'Field Surveys' },
                ].map(s => (
                  <div key={s.label} className="hero-stat">
                    <div className="hero-stat-num">{s.num}</div>
                    <div className="hero-stat-label">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT — hidden on tablet/mobile */}
            <div className="hero-photo-wrap">
              <div className="hero-photo-dots-tr" />
              <div className="hero-photo-dots-bl" />
              <div className="hero-photo-shadow" />
              <div className="hero-photo-frame">
                <img src={profile} alt="Vishwamurthy S" className="hero-photo-img" />
                <div className="hero-photo-overlay">
                  <div className="hero-photo-role">Ecologist · Naturalist</div>
                  <div className="hero-photo-name">Vishwamurthy S.</div>
                </div>
              </div>
              {[
                { top: '-4px', left: '-4px', borderTop: '2px solid var(--amber)', borderLeft: '2px solid var(--amber)' },
                { top: '-4px', right: '-4px', borderTop: '2px solid var(--amber)', borderRight: '2px solid var(--amber)' },
                { bottom: '-4px', left: '-4px', borderBottom: '2px solid var(--amber)', borderLeft: '2px solid var(--amber)' },
                { bottom: '-4px', right: '-4px', borderBottom: '2px solid var(--amber)', borderRight: '2px solid var(--amber)' },
              ].map((cs, i) => (
                <div key={i} className="hero-corner" style={cs} />
              ))}
            </div>
          </div>
        </div>

        <div className="hero-scroll">
          <div className="hero-scroll-line" />
        </div>
      </section>
    </>
  );
}
