// Legal pages — Privacy Policy, Terms of Service, Cookie Policy
// Drafted to align with: Kenya Data Protection Act 2019, GDPR (EU), CCPA (US), PECR (cookies)

const LEGAL_LAST_UPDATED = "1 May 2026";

const LegalShell = ({ chip, title, intro, children }) => (
  <div style={{ paddingTop: 24, paddingBottom: 96 }}>
    <div className="container">
      <div style={{ textAlign:'center', maxWidth: 760, margin: '40px auto 56px' }}>
        <span className="chip" style={{ marginBottom: 18 }}>{chip}</span>
        <h1 className="h1">{title}</h1>
        {intro && <p className="lede" style={{ marginTop: 16 }}>{intro}</p>}
        <div style={{ marginTop: 14, fontSize: 13, color: 'var(--muted)' }}>
          Last updated: {LEGAL_LAST_UPDATED}
        </div>
      </div>

      <div className="legal-body" style={{ maxWidth: 780, margin: '0 auto' }}>
        {children}
      </div>
    </div>
    <style>{`
      .legal-body h2 { font-size: 22px; font-weight: 700; letter-spacing:-0.005em; margin: 40px 0 12px; color: var(--ink); }
      .legal-body h3 { font-size: 16px; font-weight: 600; margin: 24px 0 8px; color: var(--ink); }
      .legal-body p, .legal-body li { font-size: 15px; line-height: 1.7; color: var(--ink); }
      .legal-body p { margin: 0 0 14px; }
      .legal-body ul { padding-left: 20px; margin: 0 0 16px; }
      .legal-body li { margin-bottom: 8px; }
      .legal-body a { color: #1F4F46; text-decoration: underline; text-underline-offset: 3px; }
      .legal-body strong { font-weight: 600; }
      .legal-body .callout {
        background: var(--mint); border-radius: 16px; padding: 22px 24px; margin: 28px 0;
        color: var(--ink); font-size: 14.5px; line-height: 1.6;
      }
      .legal-body .callout strong { color: var(--ink); }
    `}</style>
  </div>
);

// ─────────────────────────────────────────────────────────────────
// Privacy Policy
// ─────────────────────────────────────────────────────────────────
const PrivacyPage = () => (
  <div data-screen-label="Privacy">
    <LegalShell
      chip="Legal / Privacy"
      title="Privacy Policy"
      intro="How GMC Studio collects, uses and protects your personal data — under the Kenya Data Protection Act, 2019 and the EU GDPR."
    >
      <div className="callout">
        <strong>Plain-language summary:</strong> We only collect what we need to respond to your enquiry and deliver work. We don't sell your data. We don't share it with marketers. You can ask us to access, correct or delete your information at any time by emailing <a href="mailto:hello@gmcstudio.co.ke">hello@gmcstudio.co.ke</a>.
      </div>

      <h2>1. Who we are</h2>
      <p>GMC Studio ("we", "our", "us") is a design studio based in Nairobi, Kenya. We act as the <strong>data controller</strong> for personal information you submit through our website, by email, by phone, or via WhatsApp.</p>
      <p>Contact: <a href="mailto:hello@gmcstudio.co.ke">hello@gmcstudio.co.ke</a> · +254 784 499 450 · Nairobi, Kenya.</p>

      <h2>2. Laws we comply with</h2>
      <ul>
        <li><strong>Kenya Data Protection Act, 2019</strong> and the regulations issued by the Office of the Data Protection Commissioner (ODPC).</li>
        <li><strong>EU General Data Protection Regulation (GDPR)</strong> — where we collect data from individuals in the European Economic Area.</li>
        <li><strong>UK GDPR &amp; Data Protection Act 2018</strong> — where applicable to UK residents.</li>
        <li><strong>California Consumer Privacy Act (CCPA / CPRA)</strong> — where applicable to California residents.</li>
      </ul>

      <h2>3. What we collect</h2>
      <p>We only collect what we genuinely need to do business with you:</p>
      <ul>
        <li><strong>Identity &amp; contact data:</strong> name, organisation, email address, mobile number — when you submit our contact form, send us a WhatsApp, email or call.</li>
        <li><strong>Project data:</strong> the brief, files and content you share with us in order for us to deliver design and print work.</li>
        <li><strong>Transaction data:</strong> invoicing details, deposit and balance payment records.</li>
        <li><strong>Technical data:</strong> basic, anonymised website analytics (pages viewed, device type, country) — only if you accept analytics cookies.</li>
      </ul>
      <p>We do <strong>not</strong> knowingly collect data from anyone under 18, and we do not collect <strong>sensitive personal data</strong> (health, biometric, political, religious data) unless it is part of a research publication you ask us to design — in which case we treat it as your confidential project material and never use it for any other purpose.</p>

      <h2>4. Why we use it (lawful bases)</h2>
      <ul>
        <li><strong>To respond to your enquiry and provide a quote</strong> — performance of a contract / pre-contract steps you request (KDPA s.30(b); GDPR Art. 6(1)(b)).</li>
        <li><strong>To deliver design, print and delivery services</strong> — performance of a contract.</li>
        <li><strong>To send you project updates, invoices and proofs</strong> — performance of a contract.</li>
        <li><strong>To keep accounting and tax records</strong> — legal obligation (Kenya Revenue Authority / KRA requirements).</li>
        <li><strong>To improve our website</strong> — your consent (analytics cookies only, opt-in).</li>
      </ul>
      <p>We <strong>do not</strong> use your data for marketing without your separate, explicit consent, and we never sell it.</p>

      <h2>5. Who we share it with</h2>
      <p>We keep your information inside our studio as much as possible. Where we have to share it, it is only with carefully chosen processors who are bound by written confidentiality and data processing terms:</p>
      <ul>
        <li><strong>Print partners</strong> in Kenya — to produce physical print jobs you've commissioned.</li>
        <li><strong>Courier &amp; delivery providers</strong> — to deliver physical materials to you or your event venue.</li>
        <li><strong>Cloud storage &amp; email providers</strong> — to securely store project files and communicate with you.</li>
        <li><strong>Accountants and tax authorities (KRA)</strong> — where required by law.</li>
      </ul>
      <p>We do not share your data with advertisers, data brokers, or any third party for marketing purposes.</p>

      <h2>6. International transfers</h2>
      <p>Our cloud and email providers may store data on servers outside Kenya (typically in the EU or US). When this happens we ensure the transfer is protected by:</p>
      <ul>
        <li>An adequacy decision under the KDPA / GDPR where one exists, or</li>
        <li>Standard contractual clauses, or</li>
        <li>Your explicit consent for the specific transfer.</li>
      </ul>

      <h2>7. How long we keep it</h2>
      <ul>
        <li><strong>Active project files &amp; correspondence:</strong> 24 months after project completion, then archived or deleted on request.</li>
        <li><strong>Invoices &amp; tax records:</strong> 5 years (KRA requirement).</li>
        <li><strong>Unsuccessful enquiries:</strong> 12 months, then deleted.</li>
        <li><strong>Cookies:</strong> see our <a onClick={()=>window.__nav('cookies')} style={{ cursor:'pointer' }}>Cookie Policy</a>.</li>
      </ul>

      <h2>8. Your rights</h2>
      <p>Whether you are in Kenya, the EU, the UK or California, you have the right to:</p>
      <ul>
        <li><strong>Access</strong> the personal data we hold about you.</li>
        <li><strong>Correct</strong> inaccurate or incomplete data.</li>
        <li><strong>Delete</strong> your data (right to erasure / right to be forgotten), where the law allows.</li>
        <li><strong>Object to or restrict</strong> processing in certain circumstances.</li>
        <li><strong>Portability</strong> — receive a copy of your data in a structured, machine-readable format.</li>
        <li><strong>Withdraw consent</strong> at any time, where processing is based on consent.</li>
        <li><strong>Lodge a complaint</strong> with a regulator — in Kenya, the <a href="https://www.odpc.go.ke" target="_blank" rel="noopener">Office of the Data Protection Commissioner (ODPC)</a>; in the EU, your local Data Protection Authority.</li>
        <li><strong>California residents:</strong> opt out of "sale" or "sharing" of personal information (we do neither, but you have the right) and request information on categories of data collected.</li>
      </ul>
      <p>To exercise any of these rights, email <a href="mailto:hello@gmcstudio.co.ke">hello@gmcstudio.co.ke</a>. We respond within 30 days.</p>

      <h2>9. Security</h2>
      <p>We protect your data with reasonable technical and organisational measures: encrypted email, access-controlled cloud storage, password-protected devices, and confidentiality agreements with print partners. No system is 100% secure, but we take this responsibility seriously and notify you and the ODPC of any qualifying breach within 72 hours.</p>

      <h2>10. Cookies &amp; tracking</h2>
      <p>See our dedicated <a onClick={()=>window.__nav('cookies')} style={{ cursor:'pointer' }}>Cookie Policy</a>. In short: we use a single essential preference cookie to remember your consent choice. Analytics cookies are off by default and only set if you opt in.</p>

      <h2>11. Changes</h2>
      <p>We may update this policy as our practices or the law change. The "Last updated" date at the top will reflect any changes. Material changes will be highlighted on the homepage for 30 days.</p>

      <h2>12. Contact &amp; complaints</h2>
      <p>Questions, requests or complaints: <a href="mailto:hello@gmcstudio.co.ke">hello@gmcstudio.co.ke</a> · +254 784 499 450.</p>
      <p>If you are not satisfied with our response you may complain to the Office of the Data Protection Commissioner of Kenya at <a href="https://www.odpc.go.ke" target="_blank" rel="noopener">odpc.go.ke</a>, or to your local data protection authority.</p>
    </LegalShell>
  </div>
);

// ─────────────────────────────────────────────────────────────────
// Terms of Service
// ─────────────────────────────────────────────────────────────────
const TermsPage = () => (
  <div data-screen-label="Terms">
    <LegalShell
      chip="Legal / Terms"
      title="Terms of Service"
      intro="The terms that apply when you commission design, print or delivery work from GMC Studio."
    >
      <h2>1. Agreement</h2>
      <p>By engaging GMC Studio for design, print or related services, you agree to these terms. They form the contract between you (the "Client") and GMC Studio (the "Studio") unless we sign a separate written agreement that supersedes them.</p>

      <h2>2. Quotes &amp; deposits</h2>
      <ul>
        <li>Quotes are valid for 14 days from the date issued.</li>
        <li>A <strong>70% deposit</strong> is required to begin work. The 30% balance is due before final files are released or printing is dispatched.</li>
        <li>Payment terms apply per project. Late balance payment may delay delivery.</li>
        <li>Prices are quoted in Kenyan Shillings (KES) and exclude printing where stated.</li>
      </ul>

      <h2>3. What you provide</h2>
      <p>To keep turnaround fast and quality high, you agree to provide final, design-ready content: complete text, final figures, high-resolution images, and any brand assets you want us to use. Significant content changes after work has begun may require a revised quote.</p>

      <h2>4. Revisions</h2>
      <p>Two rounds of revisions are included in every project. Additional rounds are charged at our standard rate.</p>

      <h2>5. Approvals &amp; printing</h2>
      <p>You are responsible for proofreading and approving designs before printing. Once you sign off, the Studio is not liable for errors carried into print. We strongly recommend printing a hard proof for any large-quantity job.</p>

      <h2>6. Turnaround &amp; delivery</h2>
      <p>Turnaround estimates are made in good faith. Delays caused by late content, late approvals, or third-party print or courier issues are outside our control. We will keep you informed and reschedule promptly when issues arise.</p>

      <h2>7. Intellectual property</h2>
      <ul>
        <li><strong>Your content</strong> (text, photos, research, brand assets) remains your property.</li>
        <li><strong>Final approved designs</strong> become yours on receipt of full payment, with a perpetual licence to use them for the agreed purpose. You may not resell our design templates as standalone products.</li>
        <li><strong>Working files and source files</strong> remain the Studio's property unless explicitly purchased.</li>
        <li><strong>Portfolio rights:</strong> we may show finished work in our portfolio and case studies unless you tell us in writing not to.</li>
      </ul>

      <h2>8. Confidentiality</h2>
      <p>We treat all unpublished content, research data and personal information you share with us as confidential. We do not share it with anyone outside the Studio and our printing or delivery partners (under matching confidentiality terms).</p>

      <h2>9. Cancellation</h2>
      <ul>
        <li>If you cancel after the deposit is paid, work completed up to cancellation is non-refundable.</li>
        <li>If we cancel for reasons within our control, we refund any portion of the deposit covering work not yet performed.</li>
        <li>The Monthly Design Partner plan is rolling — cancel any time before the next billing date.</li>
      </ul>

      <h2>10. Liability</h2>
      <p>Our total liability for any claim arising from a project is limited to the fees paid for that project. We are not liable for indirect or consequential losses (e.g. loss of profits, opportunity, reputation) except where the law does not permit such limitation.</p>

      <h2>11. Privacy</h2>
      <p>How we handle your personal data is set out in our <a onClick={()=>window.__nav('privacy')} style={{ cursor:'pointer' }}>Privacy Policy</a>.</p>

      <h2>12. Governing law</h2>
      <p>These terms are governed by the laws of Kenya. Any dispute will be settled by good-faith discussion first; failing that, by the courts of Nairobi.</p>

      <h2>13. Contact</h2>
      <p><a href="mailto:hello@gmcstudio.co.ke">hello@gmcstudio.co.ke</a> · +254 784 499 450 · Nairobi, Kenya.</p>
    </LegalShell>
  </div>
);

// ─────────────────────────────────────────────────────────────────
// Cookie Policy
// ─────────────────────────────────────────────────────────────────
const CookiesPage = () => {
  const [prefs, setPrefs] = React.useState(() => {
    try { return JSON.parse(localStorage.getItem('gmc_cookie_consent')) || { analytics:false, set:false }; }
    catch { return { analytics:false, set:false }; }
  });

  const update = (key, val) => {
    const next = { ...prefs, [key]: val, set: true, ts: Date.now() };
    setPrefs(next);
    try { localStorage.setItem('gmc_cookie_consent', JSON.stringify(next)); } catch {}
    window.dispatchEvent(new CustomEvent('gmc:consent', { detail: next }));
  };

  return (
    <div data-screen-label="Cookies">
      <LegalShell
        chip="Legal / Cookies"
        title="Cookie Policy"
        intro="What we store on your device, why, and how you control it."
      >
        <div className="callout">
          <strong>Short version:</strong> We use one essential cookie to remember your consent choice. Analytics is opt-in only and off by default.
        </div>

        <h2>1. What cookies are</h2>
        <p>Cookies (and similar storage like localStorage) are small files a website saves on your device. They let the site remember things between visits — like whether you've already seen and answered the cookie notice.</p>

        <h2>2. What we use</h2>
        <h3>Strictly necessary (always on)</h3>
        <ul>
          <li><strong>gmc_cookie_consent</strong> — remembers your choices on this banner. Stored for 12 months. No personal data.</li>
        </ul>
        <h3>Analytics (off by default — opt in)</h3>
        <ul>
          <li>Anonymised page-view data to help us understand which content is useful. We will only set these if you tick "Accept analytics" on the cookie banner. You can change your mind below at any time.</li>
        </ul>
        <h3>Marketing / advertising</h3>
        <ul>
          <li>None. We don't run advertising trackers or social pixels.</li>
        </ul>

        <h2>3. Manage your preferences</h2>
        <div className="card" style={{ padding: 24, border:'1px solid var(--line)' }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', gap: 16, flexWrap:'wrap' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: 15 }}>Analytics cookies</div>
              <div style={{ fontSize: 13.5, color: 'var(--muted)', marginTop: 4 }}>Help us improve the site. Anonymised. Off by default.</div>
            </div>
            <label style={{ display:'inline-flex', alignItems:'center', gap: 10, cursor:'pointer' }}>
              <input type="checkbox" checked={!!prefs.analytics} onChange={(e)=>update('analytics', e.target.checked)} style={{ width: 18, height: 18, accentColor:'var(--ink)' }}/>
              <span style={{ fontSize: 14, fontWeight: 600 }}>{prefs.analytics ? 'Enabled' : 'Disabled'}</span>
            </label>
          </div>
          {prefs.set && (
            <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 14 }}>
              Your preference is saved. You can change it any time on this page.
            </div>
          )}
        </div>

        <h2>4. How to clear cookies</h2>
        <p>You can clear cookies in your browser settings at any time. Doing so will reset your consent and the banner will appear again on your next visit.</p>

        <h2>5. Contact</h2>
        <p>Questions about cookies: <a href="mailto:hello@gmcstudio.co.ke">hello@gmcstudio.co.ke</a>.</p>
      </LegalShell>
    </div>
  );
};

Object.assign(window, { PrivacyPage, TermsPage, CookiesPage });
