// End sections: Trust strip (clients), CTA band

const Integrations = () => (
  <section className="section-pad" style={{ padding: '24px 0 96px' }}>
    <div className="container">
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1.05fr', gap: 64, alignItems:'center' }}>
        <Reveal>
        <div>
          <div className="eyebrow" style={{ marginBottom: 14 }}>04 / About</div>
          <h2 className="h2">Built inside East Africa's<br/>health sector.<br/><span style={{ color:'#1F4F46' }}>For East Africa's health sector.</span></h2>
          <p className="lede" style={{ marginTop: 18, marginBottom: 24 }}>
            Over two decades working alongside the institutions that shape public health in the region. Most of our work comes through referrals.
          </p>
          <span className="badge-mint">
            <span className="dot"></span> IDSK · KDSG · KAP · COSECSA · Nairobi County
          </span>
        </div>
        </Reveal>
        <Reveal delay={2}>
          <ClientsMap />
        </Reveal>
      </div>
    </div>
  </section>
);

const CLIENTS = [
  { x: 22,  y: 22, label: 'IDSK' },
  { x: 70,  y: 18, label: 'KDSG' },
  { x: 50,  y: 36, label: 'KAP' },
  { x: 18,  y: 56, label: 'COSECSA' },
  { x: 82,  y: 50, label: 'NRB' },
  { x: 38,  y: 76, label: 'IDSK' },
  { x: 66,  y: 78, label: 'KAP' },
  { x: 78,  y: 30, label: 'KDSG' },
  { x: 28,  y: 84, label: 'NRB' },
];

const ClientsMap = () => (
  <div style={{
    background: 'var(--mint)',
    borderRadius: 24,
    padding: 32,
    aspectRatio: '1.15 / 1',
    position: 'relative',
    overflow: 'hidden',
  }}>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position:'absolute', inset:0, width:'100%', height:'100%' }}>
      {[20, 32, 44].map(r => (
        <circle key={r} cx="50" cy="50" r={r}
          fill="none" stroke="rgba(20,47,50,0.16)" strokeWidth="0.2" strokeDasharray="0.6 0.6"/>
      ))}
      <circle cx="50" cy="50" r="10" fill="rgba(20,47,50,0.06)"/>
    </svg>

    <div style={{
      position:'absolute', left:'50%', top:'50%', transform:'translate(-50%,-50%)',
      width: 56, height: 56, borderRadius: 16, background:'#fff',
      display:'inline-flex', alignItems:'center', justifyContent:'center',
      boxShadow: '0 6px 20px rgba(20,47,50,0.12)'
    }}>
      <IconLogo size={32}/>
    </div>

    {CLIENTS.map((c, i) => (
      <ClientNode key={i} {...c} delay={i*0.15}/>
    ))}
  </div>
);

const ClientNode = ({ x, y, label, delay }) => (
  <div style={{
    position:'absolute', left:`${x}%`, top:`${y}%`,
    transform:'translate(-50%,-50%)',
    display:'flex', alignItems:'center', gap: 8,
  }}>
    <div style={{
      minWidth: 44, height: 36, padding:'0 10px', borderRadius: 12, background:'#fff',
      display:'inline-flex', alignItems:'center', justifyContent:'center',
      boxShadow: '0 4px 12px rgba(20,47,50,0.08)',
      fontSize: 10, fontWeight: 700, color: 'var(--ink)', letterSpacing:'0.04em',
      animation: `pulse 3s ${delay}s ease-in-out infinite`,
    }}>
      {label}
    </div>
  </div>
);

const CTA = () => (
  <section style={{ padding: '96px 0 96px', display:'flex', alignItems:'center', justifyContent:'center', minHeight: '60vh' }}>
    <div className="container" style={{ width:'100%' }}>
      <Reveal>
      <div className="surface-dark" style={{
        padding: '88px 32px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        borderRadius: 24,
      }}>
        <div style={{ position:'absolute', inset:0, opacity:0.06, pointerEvents:'none' }}>
          <svg viewBox="0 0 800 240" preserveAspectRatio="xMidYMid slice" style={{ width:'100%', height:'100%' }}>
            <text x="50%" y="60%" textAnchor="middle"
              fill="#E3FFCC" fontFamily="Manrope" fontWeight="800"
              fontSize="240" letterSpacing="-8">GMC</text>
          </svg>
        </div>

        <h2 className="h2" style={{ color:'#fff', position:'relative', maxWidth: 760, margin:'0 auto' }}>
          Your deadline is real.<br/><span style={{ color:'#E3FFCC' }}>Let's get started.</span>
        </h2>
        <p style={{ color: 'var(--on-dark)', fontSize: 15.5, marginTop: 18, marginBottom: 28, position:'relative', maxWidth: 560, marginInline:'auto' }}>
          Send us a WhatsApp and we'll respond with a quote within 24 hours.
        </p>
        <a className="btn btn-mint" style={{ position:'relative' }} href={WA_LINK} target="_blank" rel="noopener">
          Send us a WhatsApp <IconArrowR size={16}/>
        </a>
      </div>
      </Reveal>
    </div>
  </section>
);

Object.assign(window, { Integrations, CTA });
