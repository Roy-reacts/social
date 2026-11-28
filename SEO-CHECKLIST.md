# Post-Launch SEO Checklist

Complete these steps after deploying to your custom domain.

---

## 🔴 Immediate (Day 0–1)

### Google Search Console
- [ ] Add property: `https://your-domain.com` (URL prefix)
- [ ] Submit sitemap: `https://your-domain.com/sitemap.xml`
- [ ] Verify ownership (DNS record or HTML file)
- [ ] Check "Coverage" report for errors after 24–48h
- [ ] Request indexing for key pages: `/`, `/services/`, `/work/`, `/about/`, `/contact/`, `/faq/`

### Bing Webmaster Tools
- [ ] Add site and submit sitemap
- [ ] Verify ownership

### Analytics (Optional but Recommended)
- [ ] Add privacy-friendly analytics (Plausible, Fathom, or self-hosted Umami)
- [ ] Configure to respect `Do Not Track`
- [ ] Verify no cookies set without consent

### Netlify Forms
- [ ] Test contact form submission end-to-end
- [ ] Verify email notifications work
- [ ] Check spam/honeypot is catching bots
- [ ] Confirm success redirect shows `/contact/?success=true` page

---

## 🟠 Week 1

### Technical SEO
- [ ] Run Lighthouse (mobile) on all key pages — target 95+ on all 4 categories
- [ ] Check Core Web Vitals in Search Console (after 28 days of data)
- [ ] Verify `robots.txt` accessible at `https://your-domain.com/robots.txt`
- [ ] Verify `sitemap.xml` accessible and valid at `https://your-domain.com/sitemap.xml`
- [ ] Test all internal links (no 404s) — use Screaming Frog or similar
- [ ] Verify canonical URLs match `https://your-domain.com/...` (no trailing slash inconsistencies)
- [ ] Check `hreflang` not needed (single language) — confirm no duplicate content

### Structured Data Validation
- [ ] Test each page in [Rich Results Test](https://search.google.com/test/rich-results)
- [ ] Verify `Person`, `ProfessionalService`, `BreadcrumbList`, `FAQPage`, `BlogPosting` schemas
- [ ] Fix any errors/warnings

### Social Previews
- [ ] Test Open Graph in [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)
- [ ] Test Twitter Card in [Twitter Card Validator](https://cards-dev.twitter.com/validator)
- [ ] Verify `og:image` renders correctly (1200×630)
- [ ] Check `og:title`, `og:description` on all pages

### Content
- [ ] Replace ALL `[REPLACE: ...]` placeholders (see `PLACEHOLDERS.md`)
- [ ] Add real case study pages (minimum 2–3)
- [ ] Publish first 2 blog posts (WordPress critical error, React bugs)
- [ ] Add real project images with descriptive `alt` text
- [ ] Add profile photo (`/images/roy-snehasish.jpg`)

---

## 🟡 Month 1

### Search Performance
- [ ] Monitor Search Console "Performance" for impressions/clicks
- [ ] Identify top queries — optimize pages for those terms
- [ ] Check for manual actions in Search Console
- [ ] Submit new content (case studies, blog posts) for indexing

### Local / International
- [ ] If targeting specific countries: consider `hreflang` or geo-targeting in Search Console
- [ ] Add `areaServed` specificity in `ProfessionalService` schema if needed

### Trust Signals
- [ ] Get 3+ verified client reviews on Fiverr (link from site)
- [ ] Add real client logos to homepage (with permission)
- [ ] Consider adding testimonials section (only real, verifiable ones)
- [ ] Link LinkedIn/GitHub profiles from About page

### Content Expansion
- [ ] Publish 2–4 more blog posts targeting buyer keywords:
  - "WordPress site speed optimization checklist"
  - "React useEffect cleanup common mistakes"
  - "How much does a custom WordPress site cost"
  - "When to hire a freelance developer vs agency"
- [ ] Create dedicated landing pages for high-value services if needed

---

## 🟢 Ongoing (Monthly)

### Technical
- [ ] Run Lighthouse on key pages
- [ ] Check Search Console Coverage & Core Web Vitals
- [ ] Update `sitemap.xml` (auto-generated, but verify)
- [ ] Check for broken links (internal + external)
- [ ] Update dependencies (`npm update`) and rebuild

### Content
- [ ] Publish 1–2 blog posts per month
- [ ] Add new case studies as projects complete
- [ ] Update FAQ with new common questions
- [ ] Refresh service pricing if changed

### Authority
- [ ] Guest post on relevant dev blogs (with link back)
- [ ] Answer questions on Stack Overflow / Reddit / Dev.to with profile link
- [ ] Speak on podcasts / webinars about your specialty
- [ ] Update Fiverr profile with latest work

### Conversion
- [ ] Review contact form submissions — quality of leads?
- [ ] A/B test CTA copy/position if traffic allows
- [ ] Track inquiry-to-quote-to-close ratio
- [ ] Adjust FAQ based on actual questions received

---

## 📊 Key Metrics to Track

| Metric | Tool | Target |
|--------|------|--------|
| Organic clicks/month | Search Console | Growing MoM |
| Organic CTR | Search Console | > 3% for branded, > 1% for non-branded |
| Avg. position (target keywords) | Search Console / Ahrefs / Semrush | Top 10 for 5+ keywords |
| Lighthouse Performance | PageSpeed Insights | 95+ mobile |
| Core Web Vitals (LCP/INP/CLS) | Search Console | All "Good" |
| Contact form submissions | Netlify Forms / Analytics | Qualified leads |
| Inquiry → Quote conversion | Manual tracking | > 30% |
| Quote → Close rate | Manual tracking | > 40% |

---

## 🚫 Common Pitfalls to Avoid

- ❌ Don't add fake reviews/testimonials — Google penalties are real
- ❌ Don't keyword stuff — write for humans
- ❌ Don't block CSS/JS in robots.txt
- ❌ Don't use `noindex` on pages you want ranked
- ❌ Don't ignore mobile usability errors
- ❌ Don't buy links or use link schemes
- ❌ Don't duplicate content across pages
- ❌ Don't forget to update `SITE_URL` in all configs after domain change

---

## 🛠 Tools Reference

| Purpose | Tool |
|---------|------|
| Search performance | Google Search Console, Bing Webmaster Tools |
| Technical audit | Screaming Frog (free 500 URLs), Sitebulb |
| Keyword research | Ahrefs, Semrush, Ubersuggest, Google Keyword Planner |
| Rank tracking | Ahrefs, Semrush, AccuRanker |
| Speed/Core Web Vitals | PageSpeed Insights, Search Console, WebPageTest |
| Structured data | Rich Results Test, Schema Markup Validator |
| Social previews | Facebook Debugger, Twitter Card Validator, LinkedIn Post Inspector |
| Analytics | Plausible ($9/mo), Fathom ($14/mo), Umami (self-hosted free) |
| Backlink monitoring | Ahrefs, Semrush, Google Search Console Links report |

---

## 📅 Suggested Recurring Calendar

| Frequency | Task |
|-----------|------|
| Weekly | Check Search Console for errors, monitor form submissions |
| Bi-weekly | Publish blog post or case study |
| Monthly | Full Lighthouse audit, dependency updates, content review |
| Quarterly | Keyword research refresh, competitor analysis, strategy review |
| Annually | Full SEO audit, schema review, privacy policy update |

---

## 🎯 First 90 Days Goal

1. **Month 1**: All technical SEO green, 3+ case studies live, 2 blog posts indexed, first organic clicks
2. **Month 2**: 5+ target keywords in top 20, consistent weekly organic traffic, 5+ qualified inquiries
3. **Month 3**: 3+ keywords in top 10, predictable lead flow, case study library covering all 4 services

---

*Last updated: [REPLACE: YYYY-MM-DD] — Update this file as you complete items.*