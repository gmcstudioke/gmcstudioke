// Mid sections: Problem ("Sound familiar?"), Services, Process, Pricing
const WA_LINK = "https://wa.me/254784499450?text=Hi%20GMC%20Studio%2C%20I%27d%20like%20a%20quote%20for%20";

const PROBLEMS = [
  { n: '01', title: 'Your report is ready. The design isn\'t.', body: 'Months of research. The last thing you need is a document that looks like it was assembled the night before the deadline.' },
  { n: '02', title: 'The conference is in two weeks and nothing is printed.', body: 'Posters, banners, programmes, nametags — and a supplier who isn\'t returning your calls.' },
  { n: '03', title: 'You need someone who understands health communications.', body: 'Not a generalist who\'ll ask you to explain what a methodology section is. Someone who already knows.' },
];

const Problem = () => (
  <section style={{ background: 'var(--ink)', padding: '120px 0' }}>
    <div className="container">
      <Reveal>
        <h2 className="h2" style={{ marginBottom: 56, color: '#fff' }}>Sound familiar?</h2>
      </Reveal>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
        {PROBLEMS.map((p,i) => (
          <Reveal key={i} delay={Math.min(i+1, 4)}>
            <div className="lift" style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderLeft: '3px solid #C8502A',
              padding: '40px 36px',
              height: '100%',
              borderRadius: 20,
            }}>
              <div className="eyebrow" style={{ color: '#C8502A', marginBottom: 18 }}>{p.n}</div>
              <h3 style={{ color: '#fff', fontSize: 18, fontWeight: 600, margin: 0, lineHeight: 1.35 }}>{p.title}</h3>
              <p style={{ color: 'var(--on-dark)', fontSize: 13.5, lineHeight: 1.6, marginTop: 14, marginBottom: 0 }}>{p.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

const SERVICES = [
  { num: '01', icon: IconBook,   title: 'Conference & Event Design', sub: 'POSTERS · BANNERS · PROGRAMMES · NAMETAGS', blurb: 'Everything your event needs to look professional. Scientific posters, pull-up banners, programmes, nametags, certificates, and billboards — delivered to your venue.', price: 'from KES 8,500', unit: 'PER ITEM', turnaround: '3–5 WORKING DAYS' },
  { num: '02', icon: IconLayers, title: 'Reports & Research Design', sub: 'MOST REQUESTED', featured: true, blurb: 'Polished, print-ready publications that present your research with credibility. Health reports, NGO annual reports, donor publications, abstract books, and policy briefs.', price: 'from KES 45,000', unit: 'PER REPORT', turnaround: '7–10 WORKING DAYS' },
  { num: '03', icon: IconShield, title: 'Monthly Design Partner', sub: 'FOR ONGOING NEEDS', blurb: 'Priority access, consistent output, one contact who knows your brand inside out. For organisations with regular design and communications needs.', price: 'KES 55,000', unit: 'PER MONTH', turnaround: 'ROLLING MONTHLY · CANCEL ANYTIME' },
];

const PRINT_CHIPS = ['Scientific Posters','Banners & Backdrops','Billboards','Nametags & Lanyards','Programmes & Booklets','Certificates','Research Reports','Branded Stationery'];

const Services = () => (
  <section id="services" style={{ padding: '96px 0' }}>
    <div className="container">
      <Reveal>
        <div style={{ marginBottom: 56 }}>
          <div className="eyebrow" style={{ marginBottom: 12 }}>01 / Services</div>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', gap: 32, flexWrap:'wrap' }}>
            <h2 className="h2">What we <span style={{ color:'#1F4F46' }}>do</span></h2>
            <p className="lede" style={{ maxWidth: 320, fontSize: 14 }}>Three ways to work with GMC Studio, plus print on demand for everything we design.</p>
          </div>
        </div>
      </Reveal>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, marginBottom: 32 }}>
        {SERVICES.map((s,i) => (
          <Reveal key={i} delay={Math.min(i+1, 4)}>
            <div className="card lift" style={{
              borderRadius: 20,
              border: '1px solid var(--line)',
              borderTop: s.featured ? '3px solid #1F4F46' : '1px solid var(--line)',
              padding: 32,
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              height: '100%',
            }}>
              <div className="eyebrow" style={{ marginBottom: 14 }}>{s.num}</div>
              <h3 style={{ fontSize: 22, fontWeight: 600, margin: 0, letterSpacing:'-0.005em' }}>{s.title}</h3>
              <div style={{ marginTop: 8, fontSize: 11, fontWeight: 600, letterSpacing:'0.12em', color: '#1F4F46' }}>{s.sub}</div>
              <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.65, marginTop: 16, marginBottom: 24 }}>{s.blurb}</p>
              <div style={{ flex: 1 }}/>
              <hr style={{ border: 0, height: 1, background: 'var(--line)', margin: '0 0 16px' }} />
              <div className="num" style={{ fontSize: 18, fontWeight: 600, lineHeight: 1.2 }}>
                {s.price}
                <div style={{ fontSize: 11, fontWeight: 600, color:'var(--muted)', letterSpacing:'0.1em', marginTop: 4, fontFamily: 'Manrope, sans-serif' }}>{s.unit}</div>
              </div>
              <div style={{ fontSize: 11, fontWeight: 600, letterSpacing:'0.12em', color:'var(--muted)', marginTop: 12, minHeight: 32 }}>{s.turnaround}</div>
              <a href={WA_LINK} target="_blank" rel="noopener" className="btn btn-primary" style={{ marginTop: 16, alignSelf:'flex-start' }}>Get a quote <IconArrowR size={14}/></a>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Print on demand block */}
      <Reveal>
      <div className="surface-dark lift" style={{ borderRadius: 20, padding: 0, display:'grid', gridTemplateColumns:'1.1fr 1fr', overflow:'hidden' }}>
        <div style={{ padding: '56px 48px' }}>
          <div className="eyebrow" style={{ color:'var(--mint)', marginBottom: 14 }}>Print on Demand</div>
          <h3 style={{ color:'#fff', fontSize: 28, fontWeight: 600, margin: 0, lineHeight: 1.2, letterSpacing:'-0.01em' }}>We offer printing services for everything we design.</h3>
          <p style={{ color: 'var(--on-dark)', fontSize: 14, lineHeight: 1.65, marginTop: 16 }}>Once your design is approved, we handle professional printing and delivery directly to you or your event venue. Quoted per job based on what's being printed, quantities, and materials.</p>
          <div style={{ display:'flex', flexWrap:'wrap', gap: 8, marginTop: 24 }}>
            {PRINT_CHIPS.map(c => (
              <span key={c} style={{ fontSize: 11, fontWeight: 600, letterSpacing:'0.08em', color:'var(--mint)', border:'1px solid rgba(227,255,204,0.3)', padding:'8px 14px', borderRadius: 999 }}>{c}</span>
            ))}
          </div>
          <a href={WA_LINK} target="_blank" rel="noopener" className="btn btn-mint" style={{ marginTop: 28 }}>Request a print quote <IconArrowR size={14} stroke="var(--ink)"/></a>
        </div>
        <div style={{ background: 'linear-gradient(135deg,#1F4F46,#0c2125)', minHeight: 360, position:'relative' }}>
          <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" style={{ width:'100%', height:'100%', opacity: 0.5 }}>
            {Array.from({length: 6}).map((_,i)=>(<rect key={i} x={20+i*28} y={30+(i%2)*20} width="24" height={140-(i%2)*20} fill="rgba(227,255,204,0.2)"/>))}
          </svg>
        </div>
      </div>
      </Reveal>
    </div>
  </section>
);

// Process
const STEPS = [
  { icon: '↑', title: 'Send your final files', blurb: 'Share your final text, figures, and images. Design begins immediately — no back-and-forth on content.' },
  { icon: '◫', title: '70% deposit to begin', blurb: 'Sent with your quote. The 30% balance is due before final files or printing are released.' },
  { icon: '◉', title: 'Review and approve', blurb: 'Two revision rounds included. You approve the design before anything goes to print.' },
  { icon: '⤓', title: 'Delivered to you', blurb: 'Digital files and physical prints delivered to your door or event venue across Kenya and East Africa.' },
];

const Benefits = () => (
  <section style={{ background:'#fff', padding: '120px 0' }}>
    <div className="container">
      <Reveal>
        <div className="eyebrow" style={{ marginBottom: 12 }}>02 / Process</div>
        <h2 className="h2" style={{ marginBottom: 64 }}>Simple from <span style={{ color:'#1F4F46' }}>start to finish.</span></h2>
      </Reveal>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap: 32, position:'relative' }}>
        <div style={{ position:'absolute', top: 92, left: 0, right: 0, height: 2, background:'linear-gradient(90deg, transparent, rgba(31,79,70,0.18), transparent)' }}/>
        {STEPS.map((s,i) => (
          <Reveal key={i} delay={Math.min(i+1, 4)}>
            <div className="lift" style={{ background:'#fff', borderRadius: 20, padding: 24, border:'1px solid var(--line)', position:'relative', zIndex: 1 }}>
              <div style={{ fontSize: 64, fontWeight: 300, letterSpacing:'-0.02em', color:'rgba(31,79,70,0.18)', lineHeight: 1 }} className="num">0{i+1}</div>
              <div style={{ width: 36, height: 36, marginTop: 14, marginBottom: 14, borderRadius: 999, border:'1px solid var(--line)', display:'inline-flex', alignItems:'center', justifyContent:'center', color:'#1F4F46', fontSize: 18, animation:`counterPop 3s ${i*0.4}s ease-in-out infinite` }}>{s.icon}</div>
              <h3 style={{ fontSize: 16, fontWeight: 600, margin: 0 }}>{s.title}</h3>
              <p style={{ fontSize: 13.5, color: 'var(--muted)', marginTop: 8, lineHeight: 1.6 }}>{s.blurb}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

// Pricing band intentionally removed — pricing lives in service cards above.
const Pricing = () => null;

Object.assign(window, { Services, Benefits, Pricing, Problem, SERVICES, WA_LINK });
