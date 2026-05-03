# GMC Studio — Website Project Handover
# For: Claude Code (claude-sonnet-4-6)
# Project folder: GMCstudio/
# Deliverable: /home/claude/GMCstudio/index.html

---

## 1. BUSINESS BRIEF

**Business:** GMC Studio — gmcstudio.co.ke
**Type:** Healthcare & research design studio. Specialist in research report design,
conference & event production, NGO publications, and print on demand.
Serves health institutions, medical associations, NGOs, and conference
organisers across Kenya and East Africa.
**Primary goal:** Lead generation via WhatsApp. Every section moves a referral
from "I need this" to "I'm messaging them now."
**Secondary goal:** Portfolio credibility for cold contacts.
**Studio size:** Not mentioned anywhere on the site. Never say "one-person" or
"specialist one-person studio."

---

## 2. CONTACT DETAILS — USE EXACTLY AS WRITTEN

- WhatsApp: +254 784 499 450
- WhatsApp deep link: https://wa.me/254784499450?text=Hi%20GMC%20Studio%2C%20I%27d%20like%20a%20quote%20for%20
- Email: hello@gmcstudio.co.ke
- Website: gmcstudio.co.ke
- Location: Nairobi, Kenya

---

## 3. CRITICAL RULES — NEVER VIOLATE

1. NEVER mention Aga Khan University Hospital (AKUH) or Aga Khan University (AKU)
   anywhere on the site. Not in copy, not in the about section, not in stats,
   not in client lists. Conflict of interest — active employment.
2. NEVER mention the founder's name (Gaylord Mwangi) anywhere on the site.
3. NEVER say "one-person studio", "solo", "freelancer" or imply studio size.
4. Client credentials to use: IDSK · KDSG · KAP · COSECSA · Nairobi County.
   These are confirmed. Do not add others.
5. All experience credentials must read as "over two decades working inside
   East Africa's leading health institutions" — generic, not employer-specific.

---

## 4. VISUAL DIRECTION

**Tone:** Premium editorial minimalism. Institutional trust meets creative confidence.
**Theme:** Single light theme. Warm paper background, dark ink text.
**NO dark mode at launch.**

### Colour palette (CSS custom properties)
```css
--ink:        #0B1C2C;   /* primary text, nav, dark sections */
--paper:      #F5F2ED;   /* page background */
--forest:     #1A5C3A;   /* primary brand accent, CTAs */
--mint:       #E8F0EB;   /* light forest tint for tags/chips */
--terracotta: #C8502A;   /* secondary accent, problem cards */
--rule:       #DDD8D0;   /* borders, dividers */
--muted:      #6B6660;   /* secondary text */
--white:      #FFFFFF;
```

### Typography — Google Fonts (load via @import or link tag)
- **Display/headings:** Cormorant Garamond — weights 300, 400, 600 + italic variants
- **Body/UI:** Instrument Sans — weights 300, 400, 500
- **Labels/mono accents:** DM Mono — weight 400
- font-display: swap on all fonts

### Corners & shadows
- Buttons: border-radius 0 (sharp — signals precision)
- Cards: border-radius 6px
- Image frames: border-radius 4px
- Shadows: none except subtle 0 2px 12px rgba(11,28,44,0.08) on hover states only

### What to avoid
- No gradients (flat colours only)
- No purple, no neon, no dark mode inversion
- No stock photos of doctors or lab coats
- No carousel sliders
- No generic Wix/Squarespace template aesthetic
- No Inter, Roboto, or Arial

---

## 5. IMAGES

Use high-quality Unsplash images as placeholders throughout. Choose images that
show: printed research reports, conference signage, event branding, poster walls,
printed publications, professional print materials, design workspaces.
NOT: doctors in white coats, stethoscopes, abstract science imagery.

Use these Unsplash URLs (direct hotlink — these are free to use):

- Hero right: https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=900&q=80
  (printed reports/documents on desk)
- Services print section: https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80
  (printing/design materials)
- About section: https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80
  (professional workspace)
- CTA band background: https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1400&q=80
  (conference/event low opacity bg)
- Portfolio frame 1: https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?w=600&q=80
- Portfolio frame 2: https://images.unsplash.com/photo-1542744094-3a31f272c490?w=600&q=80
- Portfolio frame 3: https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80
- Portfolio frame 4: https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&q=80
- Portfolio frame 5: https://images.unsplash.com/photo-1576669801820-a9ab287ac0d0?w=600&q=80
- Portfolio frame 6: https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600&q=80

---

## 6. NAVIGATION

Order: Logo left · About Us · Services · Work · FAQ · [Get a Quote — CTA button right]
- Transparent background on load
- Solid --ink background on scroll (transition: background 0.3s ease)
- Bottom border: 1px solid var(--rule) appears on scroll
- Mobile: hamburger → full-screen slide-down overlay menu
- CTA button: forest green background, white text, sharp corners

---

## 7. ALL SECTIONS — BUILD IN THIS ORDER

### SECTION 1: HERO
- min-height: 100vh
- Layout: 55% left text / 45% right image — CSS grid
- Background: var(--paper) left, image right with object-fit cover
- Left panel: dark ink background with subtle dot-grid texture overlay

**Eyebrow (DM Mono, 11px, letter-spacing 0.2em, uppercase, forest green):**
Healthcare & Research Design · East Africa

**Headline (Cormorant Garamond, clamp(3rem,6vw,5.5rem), weight 300, line-height 1.05):**
Your research deserves
to look as good
*as it reads.*
(last line in italic, color: var(--forest))

**Subheadline (Instrument Sans, 1.05rem, weight 300, color: rgba(245,242,237,0.7)):**
GMC Studio designs and prints research reports, conference materials,
and NGO publications for health institutions across East Africa.
Fast turnaround. No back-and-forth.

**Primary CTA:** "Send us a WhatsApp →" — forest green bg, white text, sharp corners, pulse animation
**Secondary CTA:** "See our work ↓" — transparent, white border, anchor to #work

**Right side:** Full-bleed image (hero image URL above), slight overlay

**Animations:**
- Eyebrow: fadeUp 0.6s ease 0.1s
- Each headline line: fadeUp 0.7s ease with 0.15s stagger between lines
- Subheadline: fadeUp 0.7s ease 0.6s
- CTAs: fadeUp 0.7s ease 0.8s
- Image: clipPath wipe from right, 0.9s ease 0.4s
- CTA pulse: box-shadow breathing animation, 2s infinite

---

### SECTION 2: TICKER STRIP
- Background: var(--ink)
- CSS marquee, 30s linear infinite, pauses on hover
- Content (DM Mono, 11px, letter-spacing 0.2em, uppercase, color: rgba(245,242,237,0.5)):
CONFERENCE DESIGN · RESEARCH REPORTS · NGO PUBLICATIONS · PRINT ON DEMAND
· EAST AFRICA · MEDICAL ASSOCIATIONS · SCIENTIFIC POSTERS · ANNUAL REPORTS ·
(duplicate for seamless loop)

---

### SECTION 3: CLIENT TRUST STRIP
- Background: var(--paper)
- Padding: 48px 0
- Border top + bottom: 1px solid var(--rule)
- Layout: flex, align center, justify center, gap 48px

**Label (DM Mono, 10px, uppercase, color: var(--muted)):** TRUSTED BY

**Client names (DM Mono, 12px, letter-spacing 0.18em, uppercase, color: var(--ink)):**
IDSK · KDSG · KAP · COSECSA · NAIROBI COUNTY

- Scroll-triggered fadeUp animation

---

### SECTION 4: PROBLEM SECTION
- Background: var(--ink)
- Padding: 120px 0
- Section headline (Cormorant Garamond, italic, clamp(2.5rem,4vw,4rem), color: var(--paper)):
  *Sound familiar?*

**3 cards — CSS grid 3 columns, gap 2px:**
Each card:
- Background: rgba(255,255,255,0.04)
- Border: 1px solid rgba(255,255,255,0.08)
- Left accent border: 3px solid var(--terracotta), border-radius 0
- Padding: 40px 36px
- Stagger fade-up on scroll

Card 1:
**Title:** Your report is ready. The design isn't.
**Body:** Months of research. The last thing you need is a document that looks like it was assembled the night before the deadline.

Card 2:
**Title:** The conference is in two weeks and nothing is printed.
**Body:** Posters, banners, programmes, nametags — and a supplier who isn't returning your calls.

Card 3:
**Title:** You need someone who understands health communications.
**Body:** Not a generalist who'll ask you to explain what a methodology section is. Someone who already knows.

---

### SECTION 5: SERVICES
- Background: var(--paper)
- Padding: 120px 0
- Section label (DM Mono): 01 / Services
- Headline (Cormorant Garamond): What we *do*

**3 service cards — CSS grid, gap 2px:**
Each card:
- Background: white
- Border: 1px solid var(--rule)
- Padding: 48px 40px
- Bottom accent bar: 3px solid var(--forest), scaleX 0→1 on hover (transform-origin left)
- Hover: translateY -4px, box-shadow

Card 1 — Conference & Event Design:
- Icon: inline SVG calendar/event icon (24px, stroke var(--forest))
- Num: 01
- Title: Conference & Event Design
- Sub (DM Mono, forest): Posters · Banners · Programmes · Nametags
- Desc: Everything your event needs to look professional. Scientific posters,
  pull-up banners, programmes, nametags, certificates, and billboards —
  delivered to your venue.
- Price: from KES 8,500 per item
- Turnaround: 3–5 working days
- CTA link: "Get a quote →" → WhatsApp

Card 2 — Reports & Research Design (featured with forest left border 3px):
- Icon: inline SVG document/report icon
- Num: 02
- Title: Reports & Research Design
- Sub: Most requested
- Desc: Polished, print-ready publications that present your research with
  credibility. Health reports, NGO annual reports, donor publications,
  abstract books, and policy briefs.
- Price: from KES 45,000 per report
- Turnaround: 7–10 working days
- CTA link: "Get a quote →" → WhatsApp

Card 3 — Monthly Design Partner:
- Icon: inline SVG layers/refresh icon
- Num: 03
- Title: Monthly Design Partner
- Sub: For ongoing needs
- Desc: Priority access, consistent output, one contact who knows your brand
  inside out. For organisations with regular design and communications needs.
- Price: KES 55,000 per month
- Turnaround: Rolling monthly
- CTA link: "Get a quote →" → WhatsApp

**Print on Demand block (full-width, below cards):**
- Background: var(--ink)
- Layout: 2 columns — left text, right image
- Label (DM Mono, forest): Print on Demand
- Headline: We offer printing services for everything we design.
- Body: Once your design is approved, we handle professional printing and
  delivery directly to you or your event venue. Quoted per job based on
  what's being printed, quantities, and materials.
- Grid of 8 print items (2×4 chips, DM Mono 11px):
  Scientific Posters · Banners & Backdrops · Billboards · Nametags & Lanyards
  · Programmes & Booklets · Certificates · Research Reports · Branded Stationery
- CTA: "Request a print quote →" → WhatsApp
- Right: print materials image

---

### SECTION 6: HOW IT WORKS
- Background: white
- Padding: 120px 0
- Section label (DM Mono): 02 / Process
- Headline: Simple from *start to finish.*

**4 steps — horizontal row on desktop, vertical stack on mobile:**
Connected by dashed line between step numbers on desktop.

Each step:
- Large number (Cormorant Garamond, 5rem, weight 300, color rgba(26,92,58,0.15))
- Icon (inline SVG, 28px, stroke var(--forest))
- Title (Instrument Sans, 500, 1rem)
- Description (Instrument Sans, 300, 0.875rem, var(--muted))

Step 1: Upload icon — **Send your final files** — Share your final text, figures, and images. Design begins immediately.
Step 2: Payment/card icon — **70% deposit to begin** — Balance due before final files or printing are released.
Step 3: Eye/check icon — **Review and approve** — Two revision rounds included. You approve before anything prints.
Step 4: Truck/delivery icon — **Delivered to you** — Digital files and physical prints to your door or event venue.

Stagger animation: each step fades up with 0.15s delay between them.

---

### SECTION 7: PORTFOLIO / WORK
- Background: var(--paper)
- Padding: 120px 0
- Section label (DM Mono): 03 / Work
- Headline: Design that *speaks for itself.*
- Sub: A selection of conference, publication, and event work.

**Asymmetric masonry grid — 6 frames:**
Row 1: [wide 2/3] [tall 1/3]
Row 2: [tall 1/3] [wide 2/3]
Row 3: [equal 1/2] [equal 1/2]

Each frame:
- overflow hidden, border-radius 4px
- aspect-ratio varies per position
- Image: object-fit cover, transform scale(1) → scale(1.04) on hover (0.4s ease)
- Hover overlay: rgba(11,28,44,0.75) fadeIn
- Overlay content: project type label (DM Mono, white) + category tag

Frame labels:
1. Research Report Design
2. Conference Poster
3. NGO Annual Report
4. Event Branding
5. Scientific Poster Series
6. Conference Programme

CTA below grid: "Work with us on your next project →" → WhatsApp

---

### SECTION 8: TRUST STATS
- Background: var(--ink)
- Padding: 100px 0
- 4 stat items in a row (flex, space-between, wrap on mobile)

Each stat:
- Number (Cormorant Garamond, clamp(3.5rem,6vw,5rem), weight 300, color var(--forest))
- Label (DM Mono, 11px, letter-spacing 0.16em, uppercase, rgba(245,242,237,0.55))

Stats:
- 22 / Years inside East Africa's health sector
- 6,000+ / Health publications managed and delivered
- 30+ / Design assets delivered monthly
- 5+ / Leading health institutions served

**Counter animation:** Each number counts up from 0 on scroll entry.
Use IntersectionObserver, requestAnimationFrame, 1.5s ease-out.
Handle "+" suffix correctly. Trigger once.

---

### SECTION 9: ABOUT GMC STUDIO
- Background: var(--paper)
- Padding: 120px 0
- Section label (DM Mono): 04 / About
- 2-column layout: 55% text left, 45% image right

**Headline (Cormorant Garamond):**
Built inside East Africa's health sector.
*For East Africa's health sector.*

**Body (Instrument Sans, 300, 1rem, line-height 1.8):**
GMC Studio brings over two decades of design experience working inside East
Africa's leading health institutions. That depth of context is the foundation
of everything we produce — we understand how health research is structured,
how conferences run, and what institutions need from their communications.

Every project is handled with the same level of care: send us your final
files and we handle the rest — design, print, and delivery. No hand-holding
required. No chasing for updates. Just work that arrives on time and looks
exactly right.

Most of our clients come through referrals. That's the standard we hold
ourselves to on every job.

*Trusted by leading health institutions for over 22 years.*
*Every job handled personally. Every client satisfied.*

**4 differentiator chips (inline, forest border, mint bg, DM Mono 11px):**
Fast turnaround · Design-ready workflow · Print & delivery · Referral trusted

Right side: workspace/studio image

---

### SECTION 10: FAQ
- Background: white
- Padding: 120px 0
- Section label (DM Mono): 05 / FAQ
- Headline: Questions, *answered.*
- 2-column layout on desktop: questions left, answers appear inline (accordion)

**6 questions — accordion:**
Each item:
- Border bottom: 1px solid var(--rule)
- Question (Instrument Sans, 500, 1rem, var(--ink))
- Chevron icon rotates 180° on open (CSS transition 0.3s)
- Answer panel: max-height 0 → max-height 300px, overflow hidden, transition 0.4s ease
- Answer text: Instrument Sans, 300, 0.9rem, var(--muted)

Q1: How do I get started?
A: Send us a WhatsApp message describing what you need. We'll respond with a
quote within 24 hours. No lengthy forms, no calls required.

Q2: Why is the deposit 70%?
A: It lets us begin immediately and reserve dedicated time for your project.
The 30% balance is due before final files or printing are released.

Q3: How should I send my files?
A: Send final, design-ready documents — complete text, final figures, and
images. This is what keeps turnaround times fast and revisions minimal.

Q4: What if I need changes after the first draft?
A: Two revision rounds are included in every project. Additional rounds are
available at a small fee.

Q5: Can I request printing without design?
A: We design first, then print. All print jobs are tied to design work
completed through GMC Studio.

Q6: Do you work outside Nairobi?
A: Yes. Design is handled entirely remotely — files shared digitally. Printing
and delivery are available across Kenya and on request for EAC destinations.

---

### SECTION 11: FINAL CTA BAND
- Background: var(--ink)
- Padding: 140px 0
- Background image (CTA band URL from section 5) at 15% opacity, parallax on desktop
- Text-align: center

**Headline (Cormorant Garamond, clamp(2.8rem,5vw,4.5rem), weight 300, color var(--paper)):**
Your deadline is real.
*Let's get started.*

**Sub (Instrument Sans, 1rem, rgba(245,242,237,0.65)):**
Send us a WhatsApp and we'll respond with a quote within 24 hours.

**CTA button:** "Send us a WhatsApp →" — forest bg, white text, sharp corners
- WhatsApp icon (inline SVG) left of text
- Pulse animation: box-shadow 0 0 0 0 rgba(26,92,58,0.7) → 0 0 0 16px rgba(26,92,58,0)
  2s infinite

---

### SECTION 12: FOOTER
- Background: #060F16 (darker than ink)
- Padding: 80px 0 40px
- 3-column grid on desktop

**Column 1:**
- Logo: GMC Studio (Cormorant Garamond, 1.4rem)
- Tagline: Healthcare & Research Design · Nairobi, Kenya
- WhatsApp (with icon): +254 784 499 450
- Email (with icon): hello@gmcstudio.co.ke

**Column 2 — Quick links (DM Mono, 11px, uppercase):**
About Us · Services · Work · FAQ · Get a Quote

**Column 3 — What we do (DM Mono, 11px):**
Conference & Event Design
Reports & Research Design
Monthly Design Partner
Print on Demand

**Bottom bar:**
- Border top: 1px solid rgba(255,255,255,0.08)
- Left: © 2025 GMC Studio · gmcstudio.co.ke
- Right: hello@gmcstudio.co.ke

---

## 8. ANIMATIONS — FULL SPECIFICATION

All animations must respect: @media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }

```css
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}

@keyframes clipWipeRight {
  from { clip-path: inset(0 100% 0 0); }
  to   { clip-path: inset(0 0% 0 0); }
}

@keyframes pulse {
  0%   { box-shadow: 0 0 0 0 rgba(26,92,58,0.6); }
  70%  { box-shadow: 0 0 0 16px rgba(26,92,58,0); }
  100% { box-shadow: 0 0 0 0 rgba(26,92,58,0); }
}

@keyframes marquee {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
```

**IntersectionObserver scroll reveals:**
- threshold: 0.12
- rootMargin: '0px 0px -50px 0px'
- Add class 'visible' to trigger CSS transition
- Elements start: opacity 0, transform translateY(28px)
- Transition: opacity 0.7s ease, transform 0.7s ease
- Stagger grids with nth-child delay: calc(var(--i, 0) * 0.1s)

**Counter animation JS:**
```js
function animateCounter(el, target, suffix, duration) {
  const start = performance.now();
  const update = (time) => {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
    el.textContent = Math.round(eased * target) + suffix;
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}
```

**Parallax (desktop only):**
```js
if (window.innerWidth > 768) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (heroImg) heroImg.style.transform = `translateY(${y * 0.15}px)`;
    if (ctaBg) ctaBg.style.transform = `translateY(${y * 0.1}px)`;
  }, { passive: true });
}
```

---

## 9. TECHNICAL REQUIREMENTS

- Single HTML file: index.html
- Zero external JS dependencies
- Zero CSS frameworks
- Google Fonts via @import in CSS
- Semantic HTML5: <header>, <nav>, <main>, <section>, <footer>, <article>
- One H1 on the page (hero headline)
- Logical H2 per section, H3 for card titles
- Alt text on every <img>
- WCAG AA contrast on all text
- Focus states on all interactive elements (outline: 2px solid var(--forest))
- Skip-to-content link as first element
- Mobile-first CSS, breakpoints: 480px, 768px, 1024px, 1280px
- All images: loading="lazy" except hero (loading="eager")
- WhatsApp CTA minimum touch target: 48px height

**SEO meta tags:**
```html
<title>GMC Studio — Healthcare & Research Design, Nairobi</title>
<meta name="description" content="GMC Studio designs and prints research reports, conference materials, and NGO publications for health institutions across East Africa. Fast turnaround. Trusted by leading medical associations.">
<meta property="og:title" content="GMC Studio — Healthcare & Research Design">
<meta property="og:description" content="Research reports, conference design, and NGO publications for East Africa's health sector.">
<meta property="og:url" content="https://gmcstudio.co.ke">
<meta name="theme-color" content="#0B1C2C">
```

---

## 10. FILE STRUCTURE

```
GMCstudio/
├── CLAUDE.md          ← this file
└── index.html         ← complete production site (single file)
```

All CSS and JS inline in index.html. No separate files needed for Truehost
shared hosting deployment. Client uploads index.html via cPanel File Manager.

---

## 11. SUCCESS CRITERIA

- [ ] Loads in under 3s on a Kenyan mobile connection (3G)
- [ ] Lighthouse mobile score 85+
- [ ] All animations smooth, no jank
- [ ] WhatsApp CTA visible above the fold on mobile
- [ ] AKUH / AKU mentioned zero times
- [ ] Founder name mentioned zero times
- [ ] Studio size mentioned zero times
- [ ] All 5 client names present: IDSK, KDSG, KAP, COSECSA, Nairobi County
- [ ] 70% deposit stated clearly
- [ ] hello@gmcstudio.co.ke correct
- [ ] +254 784 499 450 correct
- [ ] WhatsApp deep link functional

---

## 12. DEPLOYMENT

Upload index.html to public_html/ on Truehost via cPanel.
No build step. No server-side code. No database.
