// Shared chrome — sticky shrinking nav, footer, logo

const Logo = () => (
  <a className="logo" onClick={() => window.__nav('home')} style={{ cursor:'pointer' }}>
    <IconLogo />
    <span>GMC Studio</span>
  </a>
);

const NAV_ITEMS = [
  { id: 'home',     label: 'Home' },
  { id: 'about',    label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'work',     label: 'Work' },
  { id: 'faq',      label: 'FAQ' },
  { id: 'contact',  label: 'Contact' },
];

const Nav = ({ active, onNav }) => {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id) => { onNav(id); setMobileOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  return (
    <div className={"nav-wrap" + (scrolled ? " scrolled" : "")}>
      <header className="container">
        <nav className="nav" aria-label="Primary">
          <Logo />
          <div className="nav-links">
            {NAV_ITEMS.map(it => (
              <a
                key={it.id}
                className={"nav-link link-u" + (active === it.id ? " active" : "")}
                onClick={() => go(it.id)}
                style={{ cursor:'pointer' }}
              >{it.label}</a>
            ))}
          </div>
          <div style={{ display:'flex', alignItems:'center', gap: 10 }}>
            <a className="btn btn-ghost" href="tel:+254784499450" style={{ padding:'10px 16px' }}>
              <IconPhone size={14}/> Call now
            </a>
            <a className="btn btn-pill-dark" href="https://wa.me/254784499450?text=Hi%20GMC%20Studio%2C%20I%27d%20like%20a%20quote%20for%20" target="_blank" rel="noopener">
              Get a Quote
            </a>
            <button onClick={()=>setMobileOpen(o=>!o)} className="nav-burger" aria-label="Menu" style={{
              display:'none', background:'transparent', border:0, padding: 8, cursor:'pointer'
            }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            </button>
          </div>
        </nav>
        {mobileOpen && (
          <div className="mobile-menu" style={{ display:'flex', flexDirection:'column', gap: 4, paddingBottom: 16 }}>
            {NAV_ITEMS.map(it => (
              <a key={it.id} onClick={()=>go(it.id)} className={"nav-link" + (active === it.id ? " active" : "")} style={{ padding:'10px 0', cursor:'pointer' }}>{it.label}</a>
            ))}
          </div>
        )}
      </header>
      <style>{`
        @media (max-width: 860px){
          .nav-burger { display: inline-flex !important; }
        }
        @media (min-width: 861px){
          .mobile-menu { display: none !important; }
        }
      `}</style>
    </div>
  );
};

// Scroll reveal helper — wraps children, observes intersection
const Reveal = ({ children, delay = 0, as: Tag = 'div', ...rest }) => {
  const ref = React.useRef(null);
  const [seen, setSeen] = React.useState(false);
  React.useEffect(() => {
    if (!ref.current || seen) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { setSeen(true); obs.disconnect(); } });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  const cls = `reveal${seen ? ' in' : ''}${delay ? ' reveal-delay-' + delay : ''}`;
  return <Tag ref={ref} className={cls + (rest.className ? ' ' + rest.className : '')} {...rest}>{children}</Tag>;
};

// Animated number counter
const CountUp = ({ to, suffix = '', prefix = '', duration = 1400 }) => {
  const ref = React.useRef(null);
  const [val, setVal] = React.useState(0);
  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const obs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setVal(Math.round(to * eased));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        obs.disconnect();
      }
    }, { threshold: 0.4 });
    obs.observe(node);
    return () => obs.disconnect();
  }, [to]);
  const formatted = val.toLocaleString();
  return <span ref={ref} className="num">{prefix}{formatted}{suffix}</span>;
};

const Footer = () => (
  <footer style={{ background: 'var(--ink)', color: '#fff', borderRadius: 0, marginTop: 0 }}>
    <div className="container" style={{ paddingTop: 80, paddingBottom: 40 }}>
      <div style={{ display:'grid', gridTemplateColumns:'1.4fr 1fr 1fr 1.1fr', gap: 48, alignItems:'start' }}>
        <div>
          <div style={{ display:'inline-flex', alignItems:'center', gap:10, marginBottom: 18 }}>
            <IconLogo />
            <span style={{ fontWeight: 700, fontSize: 17 }}>GMC Studio</span>
          </div>
          <p style={{ color: 'var(--on-dark)', fontSize: 14, lineHeight: 1.6, margin: 0, maxWidth: 280 }}>
            Healthcare & Research Design · Nairobi, Kenya. Research reports, conference materials and NGO publications for East Africa's health sector.
          </p>
        </div>

        <FooterCol title="Quick Links" links={[['About Us','about'],['Services','services'],['Work','work'],['FAQ','faq'],['Get a Quote','contact']]} />
        <FooterCol title="What We Do" links={[['Conference & Event Design','services'],['Reports & Research Design','services'],['Monthly Design Partner','services'],['Print on Demand','services']]} />

        <div>
          <h4 style={{ fontSize: 13, fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--mint)', margin: '0 0 18px' }}>Get in touch</h4>
          <ul style={{ listStyle:'none', padding: 0, margin: 0, display:'grid', gap: 12, fontSize: 14, color: 'var(--on-dark)' }}>
            <li style={{ display:'flex', gap:10, alignItems:'center' }}>
              <IconPhone size={16}/>
              <a className="link-u" href="https://wa.me/254784499450" target="_blank" rel="noopener">+254 784 499 450</a>
            </li>
            <li style={{ display:'flex', gap:10, alignItems:'center' }}>
              <IconMail size={16}/>
              <a className="link-u" href="mailto:hello@gmcstudio.co.ke">hello@gmcstudio.co.ke</a>
            </li>
            <li style={{ display:'flex', gap:10, alignItems:'center' }}><IconPin size={16}/> Nairobi, Kenya</li>
          </ul>
        </div>
      </div>

      <hr style={{ border: 0, height: 1, background: 'rgba(255,255,255,0.08)', margin: '56px 0 24px' }} />
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap: 16, fontSize: 13, color: 'var(--on-dark)' }}>
        <div>© 2025 GMC Studio · gmcstudio.co.ke</div>
        <div style={{ display:'flex', gap: 20, flexWrap:'wrap' }}>
          <a className="link-u" style={{ cursor:'pointer' }} onClick={() => window.__nav && window.__nav('privacy')}>Privacy Policy</a>
          <a className="link-u" style={{ cursor:'pointer' }} onClick={() => window.__nav && window.__nav('terms')}>Terms of Service</a>
          <a className="link-u" style={{ cursor:'pointer' }} onClick={() => window.__nav && window.__nav('cookies')}>Cookies</a>
        </div>
      </div>
    </div>
  </footer>
);

const FooterCol = ({ title, links }) => (
  <div>
    <h4 style={{ fontSize: 13, fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--mint)', margin: '0 0 18px' }}>{title}</h4>
    <ul style={{ listStyle:'none', padding: 0, margin: 0, display:'grid', gap: 12, fontSize: 14, color: 'var(--on-dark)' }}>
      {links.map((l, i) => (
        <li key={i}>
          <a className="link-u" style={{ cursor: l[1] ? 'pointer' : 'default' }} onClick={() => l[1] && window.__nav && window.__nav(l[1])}>{l[0]}</a>
        </li>
      ))}
    </ul>
  </div>
);

Object.assign(window, { Nav, Footer, Logo, Reveal, CountUp });
