# Roy Snehasish — Portfolio Website

A fast, accessible, SEO-optimized static portfolio site built with **Astro 5**, deployed on **Netlify**.

## Quick Start

### Prerequisites
- Node.js 20+
- npm (or pnpm/yarn)

### Local Development

```bash
# Install dependencies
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
├── public/                 # Static assets (copied to dist/)
│   ├── _headers           # Netlify security & cache headers
│   ├── robots.txt         # Robots.txt with sitemap reference
│   ├── site.webmanifest   # PWA manifest
│   ├── favicon.svg        # SVG favicon
│   └── images/            # Add your images here
├── src/
│   ├── components/        # Reusable components (Header, Footer, SEO, etc.)
│   ├── layouts/           # Base Layout.astro
│   ├── pages/             # All pages (auto-routed)
│   │   ├── index.astro    # Home
│   │   ├── services/      # Services & pricing
│   │   ├── work/          # Case studies listing + templates
│   │   ├── about/         # About page
│   │   ├── contact/       # Contact form (Netlify Forms)
│   │   ├── blog/          # Notes/blog listing + templates
│   │   ├── faq/           # FAQ with FAQPage schema
│   │   ├── privacy/       # Privacy policy
│   │   └── 404.astro      # Custom 404
│   └── styles/
│       ├── tokens.css     # Design tokens (colors, spacing, type)
│       └── global.css     # Global styles, reset, utilities
├── netlify.toml           # Netlify build config + headers
├── astro.config.mjs       # Astro config + sitemap
├── tsconfig.json          # TypeScript config
└── package.json
```

## Netlify Deployment

### Step-by-Step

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
   Netlify should auto-detect from `netlify.toml`:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Node version**: 20 (set in `netlify.toml`)

4. **Set Environment Variables** (in Netlify dashboard → Site settings → Environment variables)
   ```
   SITE_URL = https://your-domain.com
   ```
   Replace `your-domain.com` with your actual domain.

5. **Deploy**
   - Click "Deploy site"
   - Wait for build to complete
   - Your site will be live at `https://random-name.netlify.app`

6. **Add Custom Domain** (optional)
   - In Netlify: Domain settings → Add custom domain
   - Follow DNS instructions
   - Update `SITE_URL` environment variable to your custom domain
   - Redeploy

### Netlify Forms Setup

The contact form uses Netlify Forms automatically:
- Form has `data-netlify="true"` attribute
- Honeypot field named `bot-field` for spam protection
- Submissions appear in Netlify dashboard → Forms
- Success redirect goes to `/contact/?success=true`

**To enable email notifications:**
1. Netlify dashboard → Forms → Form notifications
2. Add "Email notification" with your email

## Customization Guide

### 1. Update SITE_URL
Edit `astro.config.mjs` and `netlify.toml`:
```js
const SITE_URL = 'https://your-actual-domain.com';
```

### 2. Replace Placeholders
Search for `[REPLACE: ...]` across the codebase. See `PLACEHOLDERS.md` for complete list.

Key files to update:
- `src/pages/index.astro` — Hero stats, featured projects
- `src/pages/services/index.astro` — All prices
- `src/pages/work/index.astro` — Case study data
- `src/pages/about/index.astro` — Experience timeline, working hours
- `src/pages/contact/index.astro` — Email address
- `src/pages/faq/index.astro` — (Review answers)
- `src/pages/blog/index.astro` — Article dates, read times
- `src/pages/privacy/index.astro` — Email, last updated date
- `src/components/Header.astro` — (No placeholders)
- `src/components/Footer.astro` — Email
- `src/components/SEO.astro` — Email in schema

### 3. Add Real Images
Place in `public/images/`:
- `/images/og-default.jpg` — 1200×630 social share image
- `/images/roy-snehasish.jpg` — Profile photo (for schema)
- `/images/logo.png` — Logo (for schema)
- `/images/work/project-slug.jpg` — Case study thumbnails
- `/images/blog/article-slug.jpg` — Blog thumbnails
- `/favicon-32.png`, `/favicon-16.png`, `/favicon-192.png`, `/favicon-512.png` — Favicons
- `/apple-touch-icon.png` — 180×180

### 4. Create Case Studies
Copy the template in `src/pages/work/index.astro` (details section) to create:
```
src/pages/work/your-project-slug/index.astro
```
Update the JSON-LD with `CaseStudy` schema type.

### 5. Write Blog Posts
Copy the template in `src/pages/blog/index.astro` (details section) to create:
```
src/pages/blog/your-article-slug/index.astro
```

## Performance Targets

This site targets **Lighthouse 95+** on all four categories (Performance, Accessibility, Best Practices, SEO) on mobile.

Key optimizations included:
- Static HTML (no client-side JS for content)
- Self-hosted fonts with `preload` + `font-display: swap`
- Responsive images (add WebP/AVIF versions)
- Minimal CSS (single global stylesheet)
- No layout shift (explicit dimensions, `aspect-ratio`)
- Security headers + long-term caching for assets
- Semantic HTML + ARIA labels

## Scripts

```bash
npm run dev       # Start dev server
npm run build     # Production build to dist/
npm run preview   # Preview dist/ locally
npm run lint      # ESLint (if configured)
npm run format    # Prettier (if configured)
```

## Tech Stack

- **Astro 5** — Static site generator
- **TypeScript** — Type safety
- **Netlify** — Hosting, forms, headers, redirects
- **Netlify Forms** — Contact form backend
- **@astrojs/sitemap** — Auto-generated sitemap.xml
- **Inter font** — Self-hosted via Google Fonts preload

## License

MIT — Feel free to use as a starting point for your own portfolio.