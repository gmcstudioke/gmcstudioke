// Pages — Home is the long landing; About/Services/Work/FAQ/Contact

const HomePage = () => (
  <div data-screen-label="Home">
    <Hero />
    <Services />
    <Benefits />
    <Pricing />
    <Integrations />
    <CTA />
  </div>
);

const AboutPage = () => (
  <div data-screen-label="About">
    <div style={{ paddingTop: 24, paddingBottom: 96 }}>
      <div className="container">
        <div style={{ textAlign:'center', maxWidth: 820, margin: '40px auto 56px' }}>
          <span className="chip" style={{ marginBottom: 18 }}>04 / About</span>
          <h1 className="h1">Built inside East Africa's health sector. For East Africa's health sector.</h1>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'1.1fr 1fr', gap: 64, alignItems:'start' }}>
          <div className="stack-20">
            <p className="lede">
              GMC Studio brings over two decades of design experience working inside East Africa's leading health institutions. That depth of context is the foundation of everything we produce — we understand how health research is structured, how conferences run, and what institutions need from their communications.
            </p>
            <p className="lede">
              Every project is handled with the same level of care: send us your final files and we handle the rest — design, print and delivery. No hand-holding required. No chasing for updates. Just work that arrives on time and looks exactly right.
            </p>
            <p className="lede">
              Most of our clients come through referrals. That's the standard we hold ourselves to on every job.
            </p>
            <div style={{ display:'flex', flexWrap:'wrap', gap: 8, marginTop: 8 }}>
              {['Fast turnaround', 'Design-ready workflow', 'Print & delivery', 'Referral trusted'].map(t => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>
          </div>

          <div className="card" style={{ padding: 32 }}>
            <div className="eyebrow" style={{ marginBottom: 18 }}>Studio at a glance</div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 24 }}>
              <Stat n="22" l="Years inside East Africa's health sector" />
              <Stat n="6,000+" l="Health publications managed" />
              <Stat n="30+" l="Design assets delivered monthly" />
              <Stat n="30+" l="Leading health institutions served" />
            </div>
            <hr className="hr-soft" style={{ margin: '24px 0' }}/>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Trusted by</div>
            <div style={{ display:'flex', flexWrap:'wrap', gap: 8 }}>
              {['IDSK', 'KDSG', 'KAP', 'COSECSA', 'Nairobi County'].map(t => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Organizations we've worked with */}
    <div style={{ paddingBottom: 96 }}>
      <div className="container">
        <Reveal>
          <div style={{ display:'grid', gridTemplateColumns:'1.1fr 1fr', gap: 48, alignItems:'flex-end', marginBottom: 40 }}>
            <h2 style={{ fontSize: 'clamp(28px, 3.4vw, 44px)', lineHeight: 1.15, letterSpacing:'-0.015em', fontWeight: 600, margin: 0, color: 'var(--ink)' }}>
              Organizations <span style={{ color: '#1F4F46' }}>we've worked with</span>
            </h2>
            <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.65, margin: 0 }}>
              Universities, research institutes, ministries and NGOs across East Africa rely on GMC Studio for their event, report and publication design.
            </p>
          </div>
        </Reveal>
        <div style={{ marginLeft: -24, marginRight: -24 }}>
          <LogoMarquee duration={55}/>
        </div>
      </div>
    </div>
  </div>
);

const Stat = ({ n, l }) => (
  <div>
    <div style={{ fontSize: 32, fontWeight: 700, letterSpacing:'-0.02em' }} className="num">{n}</div>
    <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 4 }}>{l}</div>
  </div>
);

const ServicesPage = () => (
  <div data-screen-label="Services">
    <div style={{ paddingTop: 24, paddingBottom: 24 }}>
      <div className="container">
        <div style={{ textAlign:'center', maxWidth: 820, margin: '40px auto 0' }}>
          <span className="chip" style={{ marginBottom: 18 }}>02 / Services</span>
          <h1 className="h1">What we do.</h1>
          <p className="lede" style={{ marginTop: 16 }}>
            Send your final files. We handle design, print and delivery — to you or to your event venue.
          </p>
        </div>
      </div>
    </div>
    <Services />
    <Benefits />
    <Pricing />
    <CTA />
  </div>
);

const WORK_ITEMS = [
  { tag: 'Research Report Design',  bg: '#1F4F46' },
  { tag: 'Conference Poster',       bg: '#142F32' },
  { tag: 'NGO Annual Report',       bg: '#282930' },
  { tag: 'Event Branding',          bg: '#1F4F46' },
  { tag: 'Scientific Poster Series',bg: '#142F32' },
  { tag: 'Conference Programme',    bg: '#282930' },
];

const WorkPage = () => (
  <div data-screen-label="Work" style={{ paddingTop: 24, paddingBottom: 96 }}>
    <div className="container">
      <div style={{ textAlign:'center', maxWidth: 820, margin: '40px auto 56px' }}>
        <span className="chip" style={{ marginBottom: 18 }}>03 / Work</span>
        <h1 className="h1">Design that speaks for itself.</h1>
        <p className="lede" style={{ marginTop: 16 }}>
          A selection of conference, publication and event work.
        </p>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap: 16 }}>
        {WORK_ITEMS.map((w, i) => (
          <Reveal key={i} delay={Math.min((i % 3) + 1, 4)}>
          <div className="lift" style={{
            borderRadius: 12, overflow:'hidden', aspectRatio: '4/5', position:'relative',
            background: w.bg, display:'flex', alignItems:'flex-end', padding: 20,
            cursor:'pointer',
          }}>
            <div style={{ position:'absolute', inset:0, background:'rgba(255,255,255,0.04)' }}/>
            <div style={{ position:'relative' }}>
              <div className="eyebrow" style={{ color:'var(--mint)', marginBottom: 6 }}>0{i+1}</div>
              <div style={{ color:'#fff', fontSize: 18, fontWeight: 600, letterSpacing:'-0.005em' }}>{w.tag}</div>
            </div>
          </div>
          </Reveal>
        ))}
      </div>

      <div style={{ textAlign:'center', marginTop: 56 }}>
        <a className="btn btn-primary" href={WA_LINK} target="_blank" rel="noopener">
          Work with us on your next project <IconArrowR size={16}/>
        </a>
      </div>
    </div>
  </div>
);

const FAQS = [
  { q: 'How do I get started?',
    a: 'Send us a WhatsApp message describing what you need. We\'ll respond with a quote within 24 hours. No lengthy forms, no calls required.' },
  { q: 'Why is the deposit 70%?',
    a: 'It lets us begin immediately and reserve dedicated time for your project. The 30% balance is due before final files or printing are released.' },
  { q: 'How should I send my files?',
    a: 'Send final, design-ready documents — complete text, final figures and images. This is what keeps turnaround times fast and revisions minimal.' },
  { q: 'What if I need changes after the first draft?',
    a: 'Two revision rounds are included in every project. Additional rounds are available at a small fee.' },
  { q: 'Can I request printing without design?',
    a: 'We design first, then print. All print jobs are tied to design work completed through GMC Studio.' },
  { q: 'Do you work outside Nairobi?',
    a: 'Yes. Design is handled entirely remotely — files shared digitally. Printing and delivery are available across Kenya and on request for EAC destinations.' },
];

const FAQPage = () => {
  const [open, setOpen] = React.useState(0);
  return (
    <div data-screen-label="FAQ" style={{ paddingTop: 24, paddingBottom: 96 }}>
      <div className="container">
        <div style={{ textAlign:'center', maxWidth: 720, margin: '40px auto 56px' }}>
          <span className="chip" style={{ marginBottom: 18 }}>05 / FAQ</span>
          <h1 className="h1">Questions, answered.</h1>
        </div>

        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          {FAQS.map((f, i) => (
            <Reveal key={i} delay={Math.min(i+1, 4)}>
            <div style={{ borderBottom: '1px solid var(--line)' }}>
              <button onClick={()=>setOpen(open===i?-1:i)} style={{
                width:'100%', display:'flex', justifyContent:'space-between', alignItems:'center',
                padding: '20px 0', background:'transparent', border:0, textAlign:'left',
                fontSize: 16, fontWeight: 600, color:'var(--ink)', fontFamily:'inherit',
              }}>
                {f.q}
                <span style={{
                  transition:'transform .3s ease',
                  transform: open===i ? 'rotate(180deg)' : 'rotate(0deg)',
                  display:'inline-flex',
                }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </span>
              </button>
              <div style={{
                maxHeight: open===i ? 240 : 0, overflow:'hidden',
                transition: 'max-height .4s ease',
              }}>
                <p style={{ margin: 0, padding:'0 0 20px', color:'var(--muted)', fontSize: 14.5, lineHeight: 1.65 }}>{f.a}</p>
              </div>
            </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
};

const ContactPage = () => {
  const [sent, setSent] = React.useState(false);
  const [sending, setSending] = React.useState(false);
  const [error, setError] = React.useState(null);
  const [consent, setConsent] = React.useState(false);
  const [form, setForm] = React.useState({ name:'', email:'', phone:'', org:'', message:'' });

  const encode = (data) =>
    Object.keys(data)
      .map(k => encodeURIComponent(k) + '=' + encodeURIComponent(data[k]))
      .join('&');

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!consent || sending) return;
    setSending(true);
    setError(null);
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({
          'form-name': 'contact',
          'bot-field': '',
          name: form.name,
          organisation: form.org,
          email: form.email,
          phone: form.phone,
          message: form.message,
          consent_timestamp: new Date().toISOString(),
        }),
      });
      if (!res.ok) throw new Error('Network response was not ok');
      setSent(true);
    } catch (err) {
      console.error('Form submit failed:', err);
      // Fallback to mailto so the brief is never lost
      const subject = `New project brief from ${form.name || 'website'}`;
      const bodyLines = [
        `Name: ${form.name}`,
        `Organisation: ${form.org}`,
        `Email: ${form.email}`,
        `Mobile: ${form.phone}`,
        ``,
        `Project brief:`,
        form.message,
      ];
      setError({
        message: 'We couldn\'t send your message automatically. Click below to send via email instead.',
        mailto: `mailto:hello@gmcstudio.co.ke?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`,
      });
    } finally {
      setSending(false);
    }
  };

  const reset = () => {
    setForm({ name:'', email:'', phone:'', org:'', message:'' });
    setConsent(false);
    setSent(false);
    setError(null);
  };

  return (
    <div data-screen-label="Contact" style={{ paddingTop: 24, paddingBottom: 96 }}>
      <div className="container">
        <div style={{ textAlign:'center', maxWidth: 720, margin: '40px auto 56px' }}>
          <span className="chip" style={{ marginBottom: 18 }}>Get in touch</span>
          <h1 className="h1">Let's get started.</h1>
          <p className="lede" style={{ marginTop: 16 }}>
            Send us a WhatsApp and we'll respond with a quote within 24 hours. Or use the form — we read every brief.
          </p>
          <div style={{ marginTop: 24 }}>
            <a className="btn btn-primary" href={WA_LINK} target="_blank" rel="noopener">
              Send us a WhatsApp <IconArrowR size={16}/>
            </a>
          </div>
        </div>

        <div className="contact-grid" style={{ display:'grid', gridTemplateColumns:'1fr 1.2fr', gap: 56, alignItems:'stretch' }}>
          <div style={{ display:'flex', flexDirection:'column', gap: 20, height:'100%' }}>
            <ContactRow icon={IconPhone} label="WhatsApp" value="+254 784 499 450"/>
            <ContactRow icon={IconMail}  label="Email"    value="hello@gmcstudio.co.ke"/>
            <ContactRow icon={IconPin}   label="Studio"   value="Nairobi, Kenya"/>
            <div className="surface-dark" style={{ padding: 28, flex: 1, display:'flex', flexDirection:'column', justifyContent:'center' }}>
              <div style={{ color: 'var(--mint)', fontSize: 12, fontWeight: 600, letterSpacing:'0.04em', textTransform:'uppercase' }}>Response time</div>
              <div style={{ fontSize: 16, marginTop: 10, lineHeight: 1.6, color:'#fff' }}>
                Quotes within 24 hours.<br/>Most clients come through referral.
              </div>
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            name="contact"
            method="POST"
            data-netlify="true"
            data-netlify-honeypot="bot-field"
            className="card"
            style={{ padding: 32, height:'100%', display:'flex', flexDirection:'column' }}
          >
            <input type="hidden" name="form-name" value="contact"/>
            {/* Honeypot — bots fill this; humans don't see it */}
            <p style={{ position:'absolute', left:'-10000px', top:'auto', width:1, height:1, overflow:'hidden' }} aria-hidden="true">
              <label>Don't fill this out: <input name="bot-field" tabIndex="-1" autoComplete="off"/></label>
            </p>

            {!sent ? (
              <>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 16 }}>
                  <Field label="Your name" value={form.name} onChange={(v)=>setForm({...form, name:v})} required/>
                  <Field label="Organisation" value={form.org} onChange={(v)=>setForm({...form, org:v})}/>
                </div>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 16, marginTop: 16 }}>
                  <Field label="Email" type="email" value={form.email} onChange={(v)=>setForm({...form, email:v})} required/>
                  <Field label="Mobile" type="tel" value={form.phone} onChange={(v)=>setForm({...form, phone:v})} placeholder="+254 …"/>
                </div>
                <div style={{ marginTop: 16, flex: 1, display:'flex', flexDirection:'column' }}>
                  <Field label="Tell us about the project" textarea value={form.message} onChange={(v)=>setForm({...form, message:v})} required grow/>
                </div>

                <label style={{
                  display:'flex', gap: 12, alignItems:'flex-start', marginTop: 18,
                  padding: 14, borderRadius: 12, border:'1px solid var(--line)',
                  background:'#FAFBFC', cursor:'pointer',
                }}>
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e)=>setConsent(e.target.checked)}
                    required
                    style={{ width: 18, height: 18, marginTop: 2, accentColor:'var(--ink)', flex:'0 0 auto' }}
                  />
                  <span style={{ fontSize: 13, color:'var(--ink)', lineHeight: 1.55 }}>
                    I consent to GMC Studio collecting and processing my personal data (name, contact details, project brief) for the purpose of responding to this enquiry, in line with the{' '}
                    <a onClick={(e)=>{ e.preventDefault(); window.__nav && window.__nav('privacy'); }} style={{ color:'#1F4F46', textDecoration:'underline', cursor:'pointer' }}>Privacy Policy</a>. I can withdraw consent at any time.
                  </span>
                </label>

                <button type="submit" disabled={!consent || sending} className="btn btn-primary" style={{
                  marginTop: 18, alignSelf:'flex-start',
                  opacity: (consent && !sending) ? 1 : 0.45,
                  cursor: (consent && !sending) ? 'pointer' : 'not-allowed',
                }}>
                  {sending ? 'Sending…' : <>Send brief <IconArrowR size={16}/></>}
                </button>

                {error && (
                  <div style={{
                    marginTop: 16, padding: 14, borderRadius: 10,
                    background: 'rgba(200,80,42,0.08)', border:'1px solid rgba(200,80,42,0.25)',
                    fontSize: 13.5, color:'#8b3a18', lineHeight: 1.55,
                  }}>
                    {error.message}{' '}
                    <a href={error.mailto} style={{ color:'#8b3a18', fontWeight: 600, textDecoration:'underline' }}>
                      Open email
                    </a>
                  </div>
                )}
              </>
            ) : (
              <div style={{ textAlign:'center', padding: '24px 0', flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' }}>
                <div style={{
                  width: 72, height: 72, borderRadius: 99, background:'var(--mint)',
                  display:'inline-flex', alignItems:'center', justifyContent:'center', marginBottom: 24,
                  boxShadow: '0 12px 30px rgba(20,47,50,0.10)',
                }}>
                  <IconCheck size={32} stroke="var(--ink)"/>
                </div>
                <span className="chip" style={{ marginBottom: 14 }}>Message sent</span>
                <h3 className="h3" style={{ fontSize: 26, letterSpacing:'-0.01em' }}>
                  Thank you{form.name ? `, ${form.name.split(' ')[0]}` : ''}.
                </h3>
                <p style={{ color: 'var(--muted)', marginTop: 12, maxWidth: 380, lineHeight: 1.6 }}>
                  Your brief is on its way to <strong style={{ color:'var(--ink)' }}>hello@gmcstudio.co.ke</strong>. We'll respond with a quote within 24 hours.
                </p>
                <div style={{ display:'flex', gap: 12, marginTop: 28, flexWrap:'wrap', justifyContent:'center' }}>
                  <a className="btn btn-mint" href={WA_LINK} target="_blank" rel="noopener">
                    Chat on WhatsApp <IconArrowR size={14} stroke="var(--ink)"/>
                  </a>
                  <button type="button" className="btn btn-ghost" onClick={reset}>
                    Send another
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px){
          .contact-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
        }
      `}</style>
    </div>
  );
};

const ContactRow = ({ icon: Icon, label, value }) => (
  <div className="card" style={{ display:'flex', gap: 14, padding: 22, alignItems:'center' }}>
    <div style={{
      width: 44, height: 44, borderRadius: 12,
      background: 'rgba(20,47,50,0.06)',
      display:'inline-flex', alignItems:'center', justifyContent:'center', flex:'0 0 auto',
    }}><Icon size={18} stroke="var(--ink)"/></div>
    <div>
      <div className="eyebrow">{label}</div>
      <div style={{ fontSize: 15, fontWeight: 600, marginTop: 4 }}>{value}</div>
    </div>
  </div>
);

const Field = ({ label, value, onChange, textarea, type='text', required, placeholder, grow }) => {
  const common = {
    value, onChange: (e)=>onChange(e.target.value), required, placeholder,
    style: {
      width:'100%', padding:'12px 14px', borderRadius: 10,
      border:'1px solid var(--line)', background:'#FAFBFC',
      fontFamily:'inherit', fontSize: 14, color: 'var(--ink)',
      outline:'none', transition:'border-color .15s ease',
      resize: textarea ? 'vertical' : undefined,
      flex: textarea && grow ? 1 : undefined,
      minHeight: textarea && grow ? 140 : undefined,
    },
    onFocus: (e)=>e.target.style.borderColor='var(--ink)',
    onBlur: (e)=>e.target.style.borderColor='var(--line)',
  };
  return (
    <label style={{ display: textarea && grow ? 'flex' : 'block', flexDirection:'column', flex: textarea && grow ? 1 : undefined }}>
      <div className="eyebrow" style={{ marginBottom: 8 }}>{label}</div>
      {textarea ? <textarea rows={5} {...common}/> : <input type={type} {...common}/>}
    </label>
  );
};

Object.assign(window, { HomePage, AboutPage, ServicesPage, WorkPage, FAQPage, ContactPage });
