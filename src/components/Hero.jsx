import React, { useEffect, useRef } from 'react';
import profile from '../assets/profile.jpeg';

export default function Hero() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId, w, h;
    const particles = [];

    function resize() { w = canvas.width = canvas.offsetWidth; h = canvas.height = canvas.offsetHeight; }
    function createParticle() {
      return { x: Math.random()*w, y: h+10, size: Math.random()*3+1,
        speedY: -(Math.random()*0.6+0.2), speedX: (Math.random()-0.5)*0.3,
        opacity: Math.random()*0.5+0.1, life: 0, maxLife: Math.random()*400+200 };
    }
    for (let i=0;i<60;i++){const p=createParticle();p.y=Math.random()*h;p.life=Math.random()*p.maxLife;particles.push(p);}
    function draw() {
      ctx.clearRect(0,0,w,h);
      if(particles.length<60) particles.push(createParticle());
      particles.forEach((p,i)=>{
        p.x+=p.speedX;p.y+=p.speedY;p.life++;
        const fade=p.life<40?p.life/40:p.life>p.maxLife-40?(p.maxLife-p.life)/40:1;
        ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
        ctx.fillStyle=`rgba(107,158,94,${p.opacity*fade})`;ctx.fill();
        if(p.life>=p.maxLife||p.y<-10) particles[i]=createParticle();
      });
      animId=requestAnimationFrame(draw);
    }
    resize();draw();
    window.addEventListener('resize',resize);
    return ()=>{cancelAnimationFrame(animId);window.removeEventListener('resize',resize);};
  }, []);

  return (
    <>
      <style>{`
        .h-section {
          position: relative; min-height: 100vh;
          display: flex; align-items: center;
          overflow: hidden;
          background: linear-gradient(180deg,#0a1a0b 0%,#0d1f0f 40%,#111f0d 100%);
        }
        .h-canvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
        .h-wrap {
          position: relative; z-index: 1;
          max-width: 1200px; margin: 0 auto;
          padding: 8rem 2.5rem 4rem;
          width: 100%;
        }
        .h-grid {
          display: grid;
          grid-template-columns: 1fr 340px;
          gap: 5rem; align-items: center;
        }
        .h-tag {
          font-family: var(--font-mono); font-size: 0.8rem;
          letter-spacing: 0.2em; text-transform: uppercase;
          color: var(--amber); margin-bottom: 1.2rem;
          animation: hFade 0.8s ease both;
        }
        .h-name {
          font-family: var(--font-display);
          font-size: clamp(2.4rem,5vw,4rem);
          font-weight: 900; line-height: 1.05;
          color: var(--cream); margin-bottom: 0.4rem;
          animation: hFade 0.8s 0.1s ease both;
        }
        .h-line {
          width: 80px; height: 3px;
          background: linear-gradient(90deg,var(--amber),transparent);
          margin-bottom: 2rem;
          animation: hFade 0.8s 0.15s ease both;
        }
        .h-bio {
          font-size: 1rem; color: rgba(244,237,224,0.7);
          line-height: 1.85; margin-bottom: 2.5rem;
          animation: hFade 0.8s 0.3s ease both;
        }
        .h-btns {
          display: flex; gap: 1rem; flex-wrap: wrap;
          animation: hFade 0.8s 0.4s ease both;
        }
        .h-btn-a {
          padding: 0.9rem 2rem;
          background: var(--leaf-green); color: var(--cream);
          font-family: var(--font-mono); font-size: 0.8rem;
          letter-spacing: 0.1em; text-transform: uppercase;
          border-radius: 4px; transition: background 0.3s, transform 0.2s;
        }
        .h-btn-a:hover { background: var(--moss); transform: translateY(-2px); }
        .h-btn-b {
          padding: 0.9rem 2rem;
          border: 1px solid rgba(107,158,94,0.4); color: var(--sage);
          font-family: var(--font-mono); font-size: 0.8rem;
          letter-spacing: 0.1em; text-transform: uppercase;
          border-radius: 4px; transition: border-color 0.3s, color 0.3s;
        }
        .h-btn-b:hover { border-color: var(--sage); color: var(--cream); }
        .h-stats {
          display: flex; margin-top: 3rem;
          border-top: 1px solid rgba(107,158,94,0.12);
          padding-top: 2rem;
          animation: hFade 0.8s 0.5s ease both;
        }
        .h-stat { flex: 1; padding-right: 2rem; }
        .h-stat+.h-stat { padding-left: 2rem; border-left: 1px solid rgba(107,158,94,0.12); }
        .h-stat-n { font-family: var(--font-display); font-size: 1.8rem; font-weight: 700; color: var(--amber); line-height: 1; }
        .h-stat-l { font-family: var(--font-mono); font-size: 0.62rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--moss); margin-top: 0.4rem; line-height: 1.4; }
        /* Photo */
        .h-photo { position: relative; animation: hFade 0.8s 0.25s ease both; }
        .h-photo-shadow {
          position: absolute; top: 14px; left: 14px;
          width: 100%; height: 100%;
          background: linear-gradient(135deg,var(--forest-green),var(--leaf-green));
          border-radius: 8px; opacity: 0.5; z-index: 1;
        }
        .h-photo-frame {
          position: relative; z-index: 2;
          border-radius: 8px; overflow: hidden;
          border: 1px solid rgba(107,158,94,0.4);
          box-shadow: 0 24px 60px rgba(0,0,0,0.5);
        }
        .h-photo-img { width: 100%; height: 420px; object-fit: cover; object-position: center top; display: block; }
        .h-photo-overlay {
          position: absolute; bottom: 0; left: 0; right: 0;
          background: linear-gradient(to top,rgba(10,26,11,0.95) 0%,transparent 100%);
          padding: 2rem 1.5rem 1.2rem;
        }
        .h-photo-role { font-family: var(--font-mono); font-size: 0.65rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--amber); margin-bottom: 0.3rem; }
        .h-photo-name { font-family: var(--font-display); font-size: 1.1rem; font-weight: 700; color: var(--cream); }
        .h-corner { position: absolute; width: 22px; height: 22px; z-index: 3; }
        .h-scroll { position: absolute; bottom: 2rem; left: 50%; transform: translateX(-50%); }
        .h-scroll-line { width: 1px; height: 50px; background: linear-gradient(to bottom,rgba(107,158,94,0.4),transparent); animation: sPulse 2s ease infinite; }

        @media (max-width: 960px) {
          .h-grid { grid-template-columns: 1fr; gap: 0; }
          .h-photo { display: none; }
          .h-wrap { padding: 7rem 1.5rem 4rem; }
        }
        @media (max-width: 480px) {
          .h-wrap { padding: 6rem 1rem 3rem; }
          .h-name { font-size: 2rem; }
          .h-btns { flex-direction: column; }
          .h-btn-a, .h-btn-b { text-align: center; }
          .h-stat { padding-right: 1rem; }
          .h-stat+.h-stat { padding-left: 1rem; }
          .h-stat-n { font-size: 1.4rem; }
          .h-stat-l { font-size: 0.55rem; }
        }
        @keyframes hFade { from{opacity:0;transform:translateY(20px);}to{opacity:1;transform:translateY(0);} }
        @keyframes sPulse { 0%,100%{opacity:0.4;}50%{opacity:1;} }
      `}</style>

      <section id="home" className="h-section">
        <canvas ref={canvasRef} className="h-canvas" />
        <div className="h-wrap">
          <div className="h-grid">
            <div>
              <p className="h-tag">◆ Ecologist &amp; Wildlife Biologist</p>
              <h1 className="h-name">Vishwamurthy S.</h1>
              <div className="h-line" />
              <p className="h-bio">
                Aspiring ecologist with a B.Sc. (Hons.) in Forestry, GATE Ecology and Evolution AIR&nbsp;48,
                with a deep passion for wildlife biology, conservation research and Human Wildlife Conflict
                at central western ghats. I grew up in Honnali, a small town along the banks of the
                Tungabhadra River, Karnataka — shaped by the river, its otters, and a rich birdlife that
                sparked a lifelong curiosity for the natural world.
              </p>
              <div className="h-btns">
                <a href="#fieldwork" className="h-btn-a">Explore Work</a>
                <a href="#contact" className="h-btn-b">Get in Touch</a>
              </div>
              <div className="h-stats">
                {[{num:'AIR 48',label:'GATE Ecology & Evolution'},{num:'8.329',label:'CGPA'},{num:'3+',label:'Field Surveys'}].map(s=>(
                  <div key={s.label} className="h-stat">
                    <div className="h-stat-n">{s.num}</div>
                    <div className="h-stat-l">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="h-photo">
              <div className="h-photo-shadow" />
              <div className="h-photo-frame">
                <img src={profile} alt="Vishwamurthy S" className="h-photo-img" />
                <div className="h-photo-overlay">
                  <div className="h-photo-role">Ecologist · Naturalist</div>
                  <div className="h-photo-name">Vishwamurthy S.</div>
                </div>
              </div>
              {[{top:'-4px',left:'-4px',borderTop:'2px solid var(--amber)',borderLeft:'2px solid var(--amber)'},
                {top:'-4px',right:'-4px',borderTop:'2px solid var(--amber)',borderRight:'2px solid var(--amber)'},
                {bottom:'-4px',left:'-4px',borderBottom:'2px solid var(--amber)',borderLeft:'2px solid var(--amber)'},
                {bottom:'-4px',right:'-4px',borderBottom:'2px solid var(--amber)',borderRight:'2px solid var(--amber)'}
              ].map((cs,i)=><div key={i} className="h-corner" style={cs}/>)}
            </div>
          </div>
        </div>
        <div className="h-scroll"><div className="h-scroll-line"/></div>
      </section>
    </>
  );
}
