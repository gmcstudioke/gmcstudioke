// Main app — page routing + tweaks

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "primaryDark": "#142F32",
  "accentMint": "#E3FFCC",
  "pageBg": "#ECEEF0",
  "showPricing": true,
  "showIntegrations": true
}/*EDITMODE-END*/;

const App = () => {
  const [page, setPage] = React.useState('home');
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // expose for shared.jsx Logo click
  React.useEffect(() => { window.__nav = setPage; }, []);

  // apply tweaks to css vars
  React.useEffect(() => {
    const r = document.documentElement.style;
    r.setProperty('--ink', tweaks.primaryDark);
    r.setProperty('--mint', tweaks.accentMint);
    r.setProperty('--bg', tweaks.pageBg);
  }, [tweaks]);

  const renderPage = () => {
    switch (page) {
      case 'about':    return <AboutPage />;
      case 'services': return <ServicesPage />;
      case 'work':     return <WorkPage />;
      case 'faq':      return <FAQPage />;
      case 'contact':  return <ContactPage />;
      case 'privacy':  return <PrivacyPage />;
      case 'terms':    return <TermsPage />;
      case 'cookies':  return <CookiesPage />;
      default:         return <FilteredHome tweaks={tweaks}/>;
    }
  };

  return (
    <>
      <Nav active={page} onNav={setPage} />
      <main key={page} className="reveal in">
        {renderPage()}
      </main>
      <Footer />
      <CookieBanner />

      <TweaksPanel title="Tweaks" defaultOpen={false}>
        <TweakSection title="Colors">
          <TweakColor label="Primary dark" value={tweaks.primaryDark} onChange={(v)=>setTweak('primaryDark', v)} />
          <TweakColor label="Accent mint" value={tweaks.accentMint} onChange={(v)=>setTweak('accentMint', v)} />
          <TweakColor label="Page background" value={tweaks.pageBg} onChange={(v)=>setTweak('pageBg', v)} />
        </TweakSection>
        <TweakSection title="Sections">
          <TweakToggle label="Show pricing" value={tweaks.showPricing} onChange={(v)=>setTweak('showPricing', v)} />
          <TweakToggle label="Show integrations" value={tweaks.showIntegrations} onChange={(v)=>setTweak('showIntegrations', v)} />
        </TweakSection>
      </TweaksPanel>
    </>
  );
};

// Same as HomePage but respects toggles
const FilteredHome = ({ tweaks }) => (
  <div data-screen-label="Home">
    <Hero />
    <Problem />
    <Services />
    <Benefits />
    {tweaks.showPricing && <Pricing />}
    <CTA />
  </div>
);

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
