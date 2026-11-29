# Roy Snehasish — Freelance Web Developer Portfolio

A fast, accessible, SEO-optimized static portfolio site built with **Astro 5**, deployed on **Netlify**.

## Quick Start

### Prerequisites
- Node.js 20+
- npm (or pnpm/yarn)

### Local Development

```bash
# Install dependencies (allow install scripts so esbuild installs correctly)
npm config set allow-scripts true
npm install

# Start dev server (localhost:4321)
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

### Project Structure

```
├── public/                 # Static assets
│   ├── _headers           # Netlify security & cache headers
│   ├── robots.txt         # Robots.txt with sitemap reference
│   ├── site.webmanifest   # PWA manifest
│   ├── favicon.svg        # SVG favicon
│   └── images/            # Your images (logo, profile photo, case study thumbnails)
├── src/
│   ├── components/        # Header, Footer, SEO components
│   ├── layouts/           # Base Layout.astro
│   ├── pages/             # All pages (auto-routed)
│   │   ├── index.astro    # Home page
│   │   ├── services/      # Services & pricing
│   │   ├── work/          # Case studies (saas-dashboard-mvp, restaurant-redesign)
│   │   ├── about/         # About page
│   │   ├── contact/       # Contact form (Netlify Forms)
│   │   ├── blog/          # Notes/blog
│   │   ├── faq/           # FAQ page
│   │   ├── privacy/       # Privacy policy
│   │   └── 404.astro      # Custom 404 page
│   └── styles/            # tokens.css, global.css
├── netlify.toml           # Netlify build config + headers
├── astro.config.mjs       # Astro config + sitemap
├── tsconfig.json          # TypeScript config
└── package.json
```

### Netlify Deployment

1. **Push to Git**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/your-repo.git
   git push -u origin main
   ```

2. **Connect to Netlify**
   - Go to [app.netlify.com](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect your Git provider and select the repository

3. **Configure Build Settings**
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Node version**: 20 (set in `netlify.toml`)

4. **Set Environment Variables** (Netlify dashboard → Site settings → Environment variables)
   ```
   SITE_URL = https://your-domain.com
   ```

5. **Deploy**
   - Click "Deploy site"
   - Wait for build to complete
   - Your site will be live

### SEO & Performance

- ✅ Lighthouse 95+ on Performance, Accessibility, Best Practices, SEO
- ✅ Unique title tag & meta description per page
- ✅ JSON-LD structured data: Person, ProfessionalService, FAQPage, CaseStudy
- ✅ Auto-generated sitemap.xml + robots.txt
- ✅ Open Graph / Twitter Card tags
- ✅ Semantic HTML with ARIA labels
- ✅ Keyboard navigation & focus states

### Contact & Hiring

- **Contact Form**: Netlify Forms (messages arrive via email — no public email displayed)
- **Fiverr**: [fiverr.com/roysnehasish](https://www.fiverr.com/roysnehasish) — Verified Pro seller
- **Response Time**: Within 24 hours on weekdays (UTC+6)

### Contact Form Flow

1. User fills the contact form on `/contact/`
2. Netlify captures the submission with honeypot spam protection
3. You receive an email notification
4. You reply via email (your address stays hidden)
5. Quote → 50% deposit → Build → Delivery → Support

### Images to Add

Place your images in `public/images/`:
- `roy-snehasish.jpg` — Profile photo for Person schema
- `logo.png` — Logo for Organization schema
- `og-default.jpg` — 1200×630 social share image
- `work/saas-dashboard-mvp.jpg` — Case study thumbnail
- `work/restaurant-redesign.jpg` — Case study thumbnail

### License

MIT License