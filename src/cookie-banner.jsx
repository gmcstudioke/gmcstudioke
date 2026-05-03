// Cookie consent banner — first visit only, persists in localStorage
// Compliant with Kenya DPA 2019, GDPR (opt-in), PECR

const CookieBanner = () => {
  const [show, setShow] = React.useState(false);
  const [showDetails, setShowDetails] = React.useState(false);
  const [analytics, setAnalytics] = React.useState(false);

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem('gmc_cookie_consent');
      if (!raw) {
        // Delay slightly so it doesn't fight the hero animation
        const t = setTimeout(() => setShow(true), 800);
        return () => clearTimeout(t);
      }
    } catch {
      setShow(true);
    }
  }, []);

  const save = (prefs) => {
    const data = { ...prefs, set: true, ts: Date.now(), version: 1 };
    try { localStorage.setItem('gmc_cookie_consent', JSON.stringify(data)); } catch {}
    window.dispatchEvent(new CustomEvent('gmc:consent', { detail: data }));
    setShow(false);
  };

  const acceptAll = () => save({ analytics: true });
  const rejectAll = () => save({ analytics: false });
  const saveCustom = () => save({ analytics });

  if (!show) return null;

  return (
    <div role="dialog" aria-label="Cookie preferences" style={{
      position: 'fixed', left: 16, right: 16, bottom: 16, zIndex: 1000,
      maxWidth: 720, margin: '0 auto',
      animation: 'cookieSlide .5s cubic-bezier(.22,.61,.36,1)',
    }}>
      <div className="surface-dark" style={{
        padding: 24,
        boxShadow: '0 24px 60px rgba(0,0,0,0.25)',
        borderRadius: 20,
      }}>
        {!showDetails ? (
          <div style={{ display:'grid', gridTemplateColumns:'1fr auto', gap: 24, alignItems:'center' }} className="cb-row">
            <div>
              <div style={{ display:'flex', alignItems:'center', gap: 8, marginBottom: 8 }}>
                <span style={{ fontSize: 18 }}>🍪</span>
                <strong style={{ fontSize: 14, color:'#fff' }}>We respect your privacy</strong>
              </div>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--on-dark)', lineHeight: 1.55 }}>
                We use one essential cookie to remember your choice. Optional analytics are off by default. Read our{' '}
                <a onClick={()=>{ setShow(false); window.__nav && window.__nav('privacy'); }} style={{ color:'var(--mint)', textDecoration:'underline', cursor:'pointer' }}>Privacy Policy</a>
                {' '}and{' '}
                <a onClick={()=>{ setShow(false); window.__nav && window.__nav('cookies'); }} style={{ color:'var(--mint)', textDecoration:'underline', cursor:'pointer' }}>Cookie Policy</a>.
              </p>
            </div>
            <div className="cb-actions" style={{ display:'flex', gap: 8, flexWrap:'wrap' }}>
              <button onClick={()=>setShowDetails(true)} className="btn" style={{ background:'transparent', color:'#fff', border:'1px solid rgba(255,255,255,0.25)', padding:'10px 16px', fontSize: 13 }}>
                Customise
              </button>
              <button onClick={rejectAll} className="btn" style={{ background:'transparent', color:'#fff', border:'1px solid rgba(255,255,255,0.25)', padding:'10px 16px', fontSize: 13 }}>
                Reject all
              </button>
              <button onClick={acceptAll} className="btn btn-mint" style={{ padding:'10px 18px', fontSize: 13 }}>
                Accept all
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div style={{ display:'flex', alignItems:'center', gap: 8, marginBottom: 14 }}>
              <span style={{ fontSize: 18 }}>🍪</span>
              <strong style={{ fontSize: 14, color:'#fff' }}>Cookie preferences</strong>
            </div>
            <div style={{ display:'grid', gap: 14 }}>
              <div style={{
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 12, padding: 14, display:'flex', justifyContent:'space-between', alignItems:'center', gap: 14,
              }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color:'#fff' }}>Strictly necessary</div>
                  <div style={{ fontSize: 12, color: 'var(--on-dark)', marginTop: 2 }}>Required for the site to work. Always on.</div>
                </div>
                <span style={{ fontSize: 11, color:'var(--mint)', fontWeight: 600, letterSpacing:'0.06em' }}>ALWAYS ON</span>
              </div>

              <div style={{
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 12, padding: 14, display:'flex', justifyContent:'space-between', alignItems:'center', gap: 14,
              }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color:'#fff' }}>Analytics</div>
                  <div style={{ fontSize: 12, color: 'var(--on-dark)', marginTop: 2 }}>Anonymised page-view data. Helps us improve the site.</div>
                </div>
                <label style={{ display:'inline-flex', alignItems:'center', gap: 8, cursor:'pointer' }}>
                  <input type="checkbox" checked={analytics} onChange={(e)=>setAnalytics(e.target.checked)} style={{ width: 16, height: 16, accentColor:'var(--mint)' }}/>
                  <span style={{ fontSize: 12, color:'#fff', fontWeight: 600 }}>{analytics ? 'On' : 'Off'}</span>
                </label>
              </div>
            </div>

            <div style={{ display:'flex', gap: 8, marginTop: 18, justifyContent:'flex-end', flexWrap:'wrap' }}>
              <button onClick={()=>setShowDetails(false)} className="btn" style={{ background:'transparent', color:'#fff', border:'1px solid rgba(255,255,255,0.25)', padding:'10px 16px', fontSize: 13 }}>
                Back
              </button>
              <button onClick={saveCustom} className="btn btn-mint" style={{ padding:'10px 18px', fontSize: 13 }}>
                Save preferences
              </button>
            </div>
          </div>
        )}
      </div>
      <style>{`
        @keyframes cookieSlide {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: none; }
        }
        @media (max-width: 640px){
          .cb-row { grid-template-columns: 1fr !important; }
          .cb-actions { justify-content: stretch !important; }
          .cb-actions .btn { flex: 1; justify-content: center; }
        }
      `}</style>
    </div>
  );
};

Object.assign(window, { CookieBanner });
