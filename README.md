# Techielot Discover

**Technology you didn't know existed.**

Techielot Discover is the permanent, searchable software discovery platform for applications and clever tools featured across Techielot channels — built to run on free-tier hosting (`₹0` budget) with zero backend or database required.

---

## Technology Stack

- **Frontend:** React 18 + TypeScript + Vite
- **Styling:** Tailwind CSS (dark obsidian design system)
- **Routing:** React Router v7 (client-side SPA routing with Cloudflare Pages `_redirects` fallback)
- **Animation:** GSAP + `@gsap/react` (`prefers-reduced-motion` compliant)
- **Icons:** Lucide React
- **Content Management:** Centralised JSON file (`src/data/apps.json`) with automated build-time validation
- **Hosting:** Cloudflare Workers Static Assets — Free Tier (`₹0`)
- **Live URL:** `https://techielot-discover.techielotonline.workers.dev`
- **Source Control:** GitHub (`main` branch auto-deploys)

---

## Project Structure

```text
techielot-discover/
├── public/
│   ├── _headers           # Cloudflare security & caching headers
│   ├── favicon.svg        # Brand icon
│   ├── og-image.png       # Social preview image
│   ├── robots.txt         # Generated automatically on build
│   └── sitemap.xml        # Generated automatically from published apps
├── wrangler.jsonc         # Cloudflare static-assets SPA routing config
├── scripts/
│   ├── validate-apps.mjs  # Validates src/data/apps.json before every build
│   └── generate-seo.mjs   # Generates sitemap.xml & robots.txt before every build
├── src/
│   ├── components/        # Reusable UI components (Navbar, Footer, AppCard, SearchModal...)
│   ├── data/
│   │   ├── apps.json      # Single source of truth for the entire software catalogue
│   │   ├── categories.ts  # Category metadata & platform filters
│   │   └── site.ts        # Brand config & verified social profile URLs
│   ├── layouts/           # MainLayout wrapper
│   ├── pages/             # Route views (Home, Explore, Category, AppDetail, About, Privacy, 404)
│   ├── styles/            # Tailwind base & custom utilities
│   ├── types/             # TypeScript schema definitions
│   └── utils/             # Filtering, sorting, SEO metadata & helpers
└── package.json
```

---

## Local Development

### Prerequisites
- Node.js 18+ (tested with Node 26)
- npm 9+

### Commands

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Validate catalogue JSON only
npm run validate:apps

# Generate sitemap.xml and robots.txt only
npm run generate:seo

# Run validation + SEO generation + TypeScript check + production build
npm run build

# Preview the production build locally
npm run preview
```

---

## Content Management Guide (No React Required)

Everything in the catalogue lives inside [`src/data/apps.json`](src/data/apps.json). You do **not** need to edit any React components to publish new discoveries.

### Adding a New App

1. Open `src/data/apps.json`.
2. Copy an existing entry object (including `{` and `}`).
3. Paste it at the top of the array (remember the trailing comma between objects).
4. Update the fields:
   - `id` & `slug`: lowercase letters, numbers, and hyphens only (e.g. `"my-new-app"`). Must be unique.
   - `name`: Official application name.
   - `shortDescription`: 1–2 crisp sentences for cards and search previews.
   - `description`: Full overview for the detail page.
   - `developer`: Official developer or organization name.
   - `category`: Display name (e.g. `"Utilities"`, `"Gaming"`, `"Productivity"`).
   - `categorySlug`: One of:
     - `gaming`
     - `productivity`
     - `privacy-security`
     - `media-entertainment`
     - `internet-browsers`
     - `utilities`
     - `developer-tools`
   - `platforms`: Array containing any of `"Windows"`, `"macOS"`, `"Linux"`, `"Android"`, `"iOS"`, `"Web"`, `"Fire OS"`.
   - `licenseType`: Must accurately reflect verified licensing:
     - `"Free and Open Source"` (set `isOpenSource: true`)
     - `"Freeware"` (set `isOpenSource: false`)
     - `"Freemium"` (`true` or `false` depending on source availability)
     - `"Paid"`
     - `"Unknown / Unverified"` (set `isOpenSource: null`)
   - `licenseDetail`: Specific license string (e.g. `"MIT License"` or `"GPL-3.0"`).
   - `officialWebsite`: Official project website URL (leave `""` if none).
   - `downloadUrl`: Verified official download or releases URL.
   - `downloadLabel`: `"Visit Official Website"`, `"View GitHub Repository"`, or `"Download Official Version"`.
   - `repositoryUrl`: Source repository URL if open source (otherwise `""`).
   - `linkStatus`: `"verified"` or `"unverified"`.
   - `features`: Array of concise bullet highlights.
   - `installNote`: Helpful setup instructions.
   - `securityNote` *(optional)*: Warning about copycat domains or safe download guidance.
   - `tags`: Lowercase search keywords.
   - `featured`: Set to `true` only on the single app you want in the homepage Spotlight.
   - `published`: Set to `true` to publish, or `false` to keep as a hidden draft (excluded from the site and `sitemap.xml`).
   - `dateAdded`: `"YYYY-MM-DD"` format.
   - `instagramUrl` / `youtubeUrl`: Link to the Techielot Reel or YouTube video (leave `""` if not published yet).
5. Save the file and run `npm run validate:apps` (or `npm run build`) to confirm valid JSON.
6. Commit and push to GitHub (`main` branch). Cloudflare Pages rebuilds and deploys automatically.

### Changing the Featured App
1. Set `"featured": false` on the current featured entry.
2. Set `"featured": true` on the new spotlight entry.
3. Push to GitHub.

### Updating Official Download Links or Reels
1. Find the app entry by `"slug"` in `src/data/apps.json`.
2. Update `downloadUrl`, `officialWebsite`, `instagramUrl`, or `youtubeUrl`.
3. Update `linkStatus` to `"verified"` once confirmed.
4. Commit and push.

### Adding Screenshots & App Icons
- Place authentic, licensed screenshots inside `public/screenshots/` (e.g. `public/screenshots/localsend-1.png`) and reference them as `"/screenshots/localsend-1.png"` in the app's `screenshots` array.
- Place official app icons inside `public/icons/` and reference them in `icon`.
- Leave `screenshots: []` or `icon: ""` if no verified asset is available — the UI automatically renders a crisp emblem and neutral official-source card with zero broken images.

### Configuring Techielot Social Profile Links
Open [`src/data/site.ts`](src/data/site.ts) and populate `social.instagram` and `social.youtube` with your verified profile URLs. They will automatically appear in the navbar, homepage CTA, and footer.

---

## Deployment Architecture (Free Tier)

- **Repository:** GitHub (`techielot-discover`, branch `main`)
- **Host:** Cloudflare Workers Static Assets — Free Tier (`₹0`)
- **Live URL:** `https://techielot-discover.techielotonline.workers.dev`
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Build Output Directory:** `dist`
- **SPA Routing:** Handled natively by `wrangler.jsonc` (`"not_found_handling": "single-page-application"`). Do not add a `/* /index.html 200` rule to `public/_redirects`, which triggers Cloudflare loop error `[code: 100324]`.
- **Security Headers:** Configured in `public/_headers`
- **SEO & Sitemap:** `scripts/generate-seo.mjs` runs automatically during `prebuild` and outputs `public/sitemap.xml` and `public/robots.txt`, which Vite copies into `dist/`.

> Note: If you later attach a custom domain, update `siteUrl` in `src/data/site.ts` and `SITE_URL` in your Cloudflare build environment variables so canonical links and `sitemap.xml` match exactly.

---

## Troubleshooting

| Issue | Fix |
| --- | --- |
| Build fails on `validate:apps` | Read the terminal output — it points to the exact entry index and invalid/missing field in `src/data/apps.json` (often a missing comma or wrong date format). |
| Deep link returns 404 after refresh | Confirm `wrangler.jsonc` includes `"not_found_handling": "single-page-application"` inside `"assets"`. |
| Draft app visible publicly | Make sure `"published": false` (boolean, not string `"false"`). |
| Social preview image missing | Add a 1200×630 PNG at `public/og-image.png` to override the default social preview path. |
| Cloudflare build uses old Node version | Set `NODE_VERSION=20` in Cloudflare Pages → Settings → Environment Variables. |

---

## Disclaimer

Techielot Discover is an independent software curation directory and is **not** affiliated with or an official publisher of any third-party software listed here. All product names, licenses, and trademarks belong to their respective owners.
