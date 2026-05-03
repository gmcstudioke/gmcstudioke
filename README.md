# GMC Studio — Website

The official website for **GMC Studio** — healthcare & research design studio based in Nairobi, Kenya.

🌐 **Live:** [gmcstudio.co.ke](https://gmcstudio.co.ke)

---

## Stack

- **HTML + React 18** (loaded via UMD from unpkg, transpiled in-browser by Babel Standalone)
- **Vanilla CSS** — Manrope from Google Fonts, custom design tokens
- **No build step** — static files served directly. Edit and refresh.
- **Netlify** for hosting & CI

## Project Structure

```
.
├── index.html              # Entry point — loads React, Babel, all scripts
├── tweaks-panel.jsx        # Live tweak controls (colors, sections)
├── netlify.toml            # Netlify config (headers, caching, redirects)
├── _redirects              # SPA fallback
├── robots.txt              # SEO
├── sitemap.xml             # SEO
├── src/
│   ├── icons.jsx           # SVG icon components
│   ├── shared.jsx          # Nav, Footer, Reveal helper, CountUp
│   ├── logo-marquee.jsx    # Animated client logo strip
│   ├── sections-hero.jsx   # Hero section
│   ├── sections-mid.jsx    # Services, Process
│   ├── sections-end.jsx    # Clients map, CTA band
│   ├── pages.jsx           # About, Services, Work, FAQ, Contact pages
│   ├── legal-pages.jsx     # Privacy, Terms, Cookies
│   ├── cookie-banner.jsx   # First-visit consent banner
│   └── app.jsx             # Root component + routing
└── assets/                 # Images, logos
```

## Local Development

No build step required. Just open `index.html` in a browser, or use any static server:

```bash
# Option 1 — Python
python3 -m http.server 8000

# Option 2 — Node (npx)
npx serve .

# Option 3 — VS Code
# Use the Live Server extension
```

Then visit `http://localhost:8000`.

## Deployment

### Netlify (auto-deploy from this repo)

This repo is connected to Netlify — every push to `main` auto-deploys.

To set up from scratch:
1. Sign in at [netlify.com](https://netlify.com)
2. **Add new site → Import an existing project → Deploy with GitHub**
3. Pick `gmcstudioke/gmcstudio` → branch `main`
4. **Build settings:** leave the build command empty, publish directory `.`
5. Click **Deploy**

Netlify reads `netlify.toml` for headers and caching automatically.

### Custom Domain

To point `gmcstudio.co.ke` at Netlify:
1. Netlify → Site settings → Domain management → **Add custom domain**
2. Enter `gmcstudio.co.ke`
3. Update DNS at your registrar:
   - `A` record → `75.2.60.5` (Netlify's load balancer)
   - `CNAME` `www` → `<your-site>.netlify.app`
4. Netlify provisions a free Let's Encrypt SSL certificate automatically.

## Compliance

The site complies with:
- **Kenya Data Protection Act, 2019** — privacy policy, consent, data subject rights, ODPC complaints route
- **GDPR / UK GDPR** — lawful bases, data subject rights, opt-in cookies
- **CCPA** — disclosed in privacy policy
- **PECR** — opt-in cookies only

**To do (manual):** register GMC Studio with the [Office of the Data Protection Commissioner (ODPC)](https://www.odpc.go.ke) as a Data Controller, then add the registration number to `src/legal-pages.jsx` section 1 of the Privacy Policy.

## Contact

📧 hello@gmcstudio.co.ke
📱 +254 784 499 450
📍 Nairobi, Kenya

---

© 2025 GMC Studio
