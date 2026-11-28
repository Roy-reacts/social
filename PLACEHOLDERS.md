# Placeholders Checklist

Search for `[REPLACE: ...]` across the codebase. This file lists every placeholder with its location and what to replace it with.

---

## 🔴 Critical — Must Replace Before Launch

### Domain & URL
| Placeholder | File(s) | Replace With |
|-------------|---------|--------------|
| `[REPLACE: your-domain.com]` | `astro.config.mjs`, `netlify.toml`, `public/robots.txt`, `src/components/SEO.astro`, all pages | Your actual domain (e.g., `roysnehasish.dev`) |
| `SITE_URL` env var | Netlify dashboard → Environment variables | `https://your-domain.com` |

### Contact Email
| Placeholder | File(s) | Replace With |
|-------------|---------|--------------|
| `[REPLACE: contact@email.com]` | `src/components/SEO.astro`, `src/components/Footer.astro`, `src/pages/contact/index.astro`, `src/pages/privacy/index.astro`, `src/pages/about/index.astro` | Your professional email (e.g., `hello@roysnehasish.dev`) |

---

## 🟠 High Priority — Content Pages

### Home Page (`src/pages/index.astro`)
| Placeholder | Context | Replace With |
|-------------|---------|--------------|
| `[REPLACE: number]` | Hero trust indicator "Projects Delivered" | Actual number (e.g., `50+`) |
| `[REPLACE: rating]` | Hero trust indicator "Client Rating" | Actual rating (e.g., `5.0/5.0`) or remove if no verified reviews |

### Services Page (`src/pages/services/index.astro`)
| Placeholder | Context | Replace With |
|-------------|---------|--------------|
| `[REPLACE: price]` (×12+) | All pricing cards — Single Bug Fix, Bug Sprint, Retainer, Emergency Fix, Speed Optimization, Monthly Care, Business Site, WooCommerce Store, Complex, SaaS Starter, Marketplace, Internal Tool | Your actual Fiverr package prices in USD |
| `[REPLACE: price]` (×6) | Add-ons section — Stripe, PayPal, API Integration, SEO, Accessibility, Maintenance | Your add-on prices |

### Work / Case Studies (`src/pages/work/index.astro`)
| Placeholder | Context | Replace With |
|-------------|---------|--------------|
| `[REPLACE: Project Name]` (×3) | Case study card titles | Real project names |
| `[REPLACE: One-sentence problem...]` (×3) | Problem description | One-sentence summary of the problem |
| `[REPLACE: category]` (×3) | Badge: Bug Fix / WordPress / Custom WP / Full-Stack | Service category |
| `[REPLACE: other tech]` (×3) | Tech stack list | Additional technologies used |
| `[REPLACE: measurable outcome]` (×3) | Result line | Quantifiable result (e.g., "Fixed checkout bug in 4 hours", "PageSpeed 42→96") |
| `[REPLACE: project-slug]` (×3) | Link href | URL-friendly slug (e.g., `ecommerce-checkout-fix`) |
| JSON-LD `ItemList` | All `[REPLACE: ...]` in structured data | Match the above |

### About Page (`src/pages/about/index.astro`)
| Placeholder | Context | Replace With |
|-------------|---------|--------------|
| `[REPLACE: hours, e.g., Mon-Fri 9am-6pm UTC+6]` | Availability in stats card & communication section | Your actual working hours |
| `[REPLACE: 2022–Present]` | Timeline date | Actual start date of freelancing |
| `[REPLACE: Agency/Company]` | Previous employer name | Real company name or "Confidential" |
| `[REPLACE: 2019–2022]` | Timeline date | Actual dates |
| `[REPLACE: Company]` | Previous employer name | Real company name or "Confidential" |
| `[REPLACE: 2017–2019]` | Timeline date | Actual dates |

### Blog / Notes (`src/pages/blog/index.astro`)
| Placeholder | Context | Replace With |
|-------------|---------|--------------|
| `[REPLACE: YYYY-MM-DD]` (×2) | Article `datePublished` in JSON-LD & `datetime` attribute | Actual publication dates |
| `[REPLACE: Month DD, YYYY]` (×2) | Human-readable date display | Formatted dates |
| `[REPLACE: e.g., 8 min read]` (×2) | Read time estimate | Actual read time |

### Privacy Policy (`src/pages/privacy/index.astro`)
| Placeholder | Context | Replace With |
|-------------|---------|--------------|
| `[REPLACE: YYYY-MM-DD]` | Last updated date | Today's date or policy creation date |
| `[REPLACE: your-domain.com]` | Policy references | Your domain |
| `[REPLACE: contact@email.com]` | Contact email | Your email |

---

## 🟡 Medium Priority — Schema & SEO

### SEO Component (`src/components/SEO.astro`)
| Placeholder | Context | Replace With |
|-------------|---------|--------------|
| `[REPLACE: price]` (×4) | ProfessionalService `offers` price | Starting prices for each service |

### All Pages (JSON-LD)
Each page has JSON-LD with `[REPLACE: ...]` placeholders for:
- Project-specific data (case studies)
- Article-specific data (blog posts)
- Update to match real content when you create those pages

---

## 🟢 Images — Add Real Files

Place these in `public/images/`:

| File | Dimensions | Purpose |
|------|------------|---------|
| `og-default.jpg` | 1200×630 | Default social share image (used when no page-specific image) |
| `roy-snehasish.jpg` | 400×400+ | Profile photo for Person schema |
| `logo.png` | 512×512 | Logo for Organization/Service schema |
| `work/[project-slug].jpg` | 800×500 | Case study thumbnails |
| `blog/[article-slug].jpg` | 800×500 | Blog article thumbnails |
| `favicon-32.png` | 32×32 | Favicon |
| `favicon-16.png` | 16×16 | Favicon |
| `favicon-192.png` | 192×192 | PWA icon |
| `favicon-512.png` | 512×512 | PWA icon |
| `apple-touch-icon.png` | 180×180 | iOS home screen icon |

**Tip**: Use a tool like [realfavicongenerator.net](https://realfavicongenerator.net) to generate all favicon sizes from one source image.

---

## 📝 How to Create New Case Studies

1. Copy the template from `src/pages/work/index.astro` (the `<details>` section at bottom)
2. Create: `src/pages/work/your-project-slug/index.astro`
3. Replace all `[REPLACE: ...]` in the new file
4. Add JSON-LD with `@type: "CaseStudy"`
5. Add image to `public/images/work/your-project-slug.jpg`
6. Add a card to the grid in `src/pages/work/index.astro`

## 📝 How to Create New Blog Posts

1. Copy the template from `src/pages/blog/index.astro` (the `<details>` section at bottom)
2. Create: `src/pages/blog/your-article-slug/index.astro`
3. Replace all `[REPLACE: ...]` in the new file
4. Add JSON-LD with `@type: "BlogPosting"`
5. Add image to `public/images/blog/your-article-slug.jpg`
6. Add a card to the grid in `src/pages/blog/index.astro`

---

## ✅ Quick Verification Commands

```bash
# Find all remaining placeholders
grep -r "\[REPLACE:" src/ public/ --include="*.astro" --include="*.md" --include="*.toml" --include="*.json"

# Count them
grep -r "\[REPLACE:" src/ public/ --include="*.astro" --include="*.md" --include="*.toml" --include="*.json" | wc -l
```

**Target: Zero placeholders before launching with a custom domain.**