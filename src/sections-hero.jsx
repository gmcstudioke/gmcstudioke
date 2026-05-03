// Hero — Xurya-style with Ken Burns photo, float-in panel, animated stats

const WA = "https://wa.me/254784499450?text=Hi%20GMC%20Studio%2C%20I%27d%20like%20a%20quote%20for%20";

const Hero = () => {
  return (
    <section style={{ paddingTop: 8, paddingBottom: 0 }}>
      <div className="container">

        {/* Big rounded photo card */}
        <Reveal>
          <div style={{
            position: 'relative',
            borderRadius: 28,
            overflow: 'hidden',
            minHeight: 540,
            color: '#fff',
            padding: '56px 56px 48px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxShadow: '0 30px 80px -30px rgba(20,47,50,0.35)',
          }}>
            {/* photo layer with ken burns + slow pan */}
            <div className="hero-photo" style={{
              position:'absolute', inset: 0,
              backgroundImage: 'url(https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1800&q=80)',
              backgroundSize: 'cover', backgroundPosition: 'center',
              willChange: 'transform',
            }}/>
            {/* soft drifting light wash */}
            <div className="hero-wash" aria-hidden="true" style={{ position:'absolute', inset:0, pointerEvents:'none' }}/>
            {/* film grain */}
            <div className="hero-grain" aria-hidden="true" style={{ position:'absolute', inset:0, pointerEvents:'none', opacity: 0.18, mixBlendMode:'overlay' }}/>
            {/* gradient overlay */}
            <div style={{
              position:'absolute', inset: 0,
              background: 'linear-gradient(180deg, rgba(20,47,50,0.55) 0%, rgba(20,47,50,0.30) 50%, rgba(20,47,50,0.70) 100%)',
            }}/>

            <div style={{ position:'relative' }}>
              <div style={{ fontSize: 13, fontWeight: 500, opacity: 0.9, marginBottom: 28, letterSpacing: '0.01em' }}>
                #1 Healthcare &amp; Research Design in East Africa
              </div>
              <h1 style={{ fontSize: 'clamp(40px, 5.6vw, 80px)', lineHeight: 1.04, letterSpacing: '-0.02em', fontWeight: 600, margin: 0, maxWidth: 'min(640px, calc(100% - 320px))' }}>
                Your research<br/>deserves to be <span className="hero-accent">seen.</span>
              </h1>
            </div>

            <div style={{ position:'relative', display: 'flex', gap: 28, marginTop: 48, flexWrap:'wrap' }}>
              <a href={WA} target="_blank" rel="noopener" className="link-u" style={{ color:'#fff', fontSize: 14, fontWeight: 500 }}>
                Get in touch <span>↗</span>
              </a>
              <a href="#services" onClick={(e)=>{e.preventDefault(); document.getElementById('services')?.scrollIntoView({behavior:'smooth'});}} className="link-u" style={{ color:'#fff', fontSize: 14, fontWeight: 500 }}>
                Our services <span>↗</span>
              </a>
            </div>

            {/* Floating recent project glass panel */}
            <div className="hero-panel" style={{
              position: 'absolute',
              top: 56,
              right: 56,
              width: 260,
              background: 'rgba(255,255,255,0.14)',
              backdropFilter: 'blur(18px)',
              WebkitBackdropFilter: 'blur(18px)',
              border: '1px solid rgba(255,255,255,0.22)',
              borderRadius: 20,
              padding: 14,
            }}>
              <div style={{
                borderRadius: 12,
                overflow: 'hidden',
                aspectRatio: '1 / 1',
                backgroundImage: 'url(https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=600&q=80)',
                backgroundSize:'cover', backgroundPosition:'center',
                marginBottom: 14,
              }}/>
              <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', gap: 12, padding: '4px 8px 8px' }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', border:'1px solid rgba(255,255,255,0.5)', display:'flex', alignItems:'center', justifyContent:'center', fontSize: 14, transition:'transform .3s ease, background .3s ease', cursor:'pointer' }} onMouseEnter={e=>{e.currentTarget.style.transform='rotate(-45deg)'; e.currentTarget.style.background='rgba(255,255,255,0.15)';}} onMouseLeave={e=>{e.currentTarget.style.transform='rotate(0)'; e.currentTarget.style.background='transparent';}}>↗</div>
                <div style={{ fontSize: 14, lineHeight: 1.3, fontWeight: 500, textAlign:'right' }}>
                  Discover Our<br/>Recent Project
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Stats card overlapping bottom-right */}
        <div style={{ display:'flex', justifyContent:'flex-end', marginTop: -64, marginBottom: 0, position:'relative', zIndex: 2 }}>
          <Reveal delay={1}>
            <div style={{
              background: '#fff',
              borderRadius: 20,
              padding: '28px 36px',
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 40,
              maxWidth: 640,
              boxShadow: '0 18px 48px -12px rgba(20,47,50,0.16)',
            }}>
              {[
                { n: 22, suf:' yrs', l: "Inside East Africa's health sector" },
                { n: 6000, suf:'+', l: 'Health publications managed' },
                { n: 30, suf:'+', l: 'Leading health institutions served' },
              ].map((s,i)=>(
                <div key={i}>
                  <div style={{ fontSize: 30, fontWeight: 600, letterSpacing:'-0.01em', color: 'var(--ink)', lineHeight: 1.1 }}>
                    <CountUp to={s.n} suffix={s.suf}/>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 10, lineHeight: 1.5 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

      </div>

      {/* Focusing on quality + client logo rectangles */}
      <div className="container" style={{ marginTop: 96, marginBottom: 32 }}>
        <Reveal>
          <div style={{ display:'grid', gridTemplateColumns:'1.1fr 1fr', gap: 48, alignItems:'flex-end', marginBottom: 56 }}>
            <h2 style={{ fontSize: 'clamp(28px, 3.4vw, 44px)', lineHeight: 1.15, letterSpacing:'-0.015em', fontWeight: 600, margin: 0, color: 'var(--ink)' }}>
              Focusing on quality,<br/><span style={{ color: '#1F4F46' }}>we maintain institutional trust</span>
            </h2>
            <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.65, margin: 0 }}>
              Every report, banner, and programme we produce is print-ready, on-brand, and delivered on time. Built for the institutions that shape public health in East Africa.
            </p>
          </div>
        </Reveal>

        <div style={{ marginLeft: -24, marginRight: -24 }}>
          <LogoMarquee duration={55}/>
        </div>
      </div>
    </section>
  );
};

Object.assign(window, { Hero });
