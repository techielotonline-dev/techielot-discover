import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = (process.env.SITE_URL || 'https://techielot-discover.techielotonline.workers.dev').replace(/\/+$/, '');
const appsPath = path.resolve(process.cwd(), 'src/data/apps.json');
const publicDir = path.resolve(process.cwd(), 'public');

const apps = JSON.parse(fs.readFileSync(appsPath, 'utf8'));
const publishedApps = apps.filter((app) => app.published === true);

const categorySlugs = [
  'windows',
  'android',
  'gaming',
  'productivity',
  'privacy-security',
  'media-entertainment',
  'internet-browsers',
  'utilities',
  'developer-tools',
];

const today = new Date().toISOString().slice(0, 10);

const urls = [
  { loc: `${SITE_URL}/`, lastmod: today, priority: '1.0', changefreq: 'weekly' },
  { loc: `${SITE_URL}/apps`, lastmod: today, priority: '0.9', changefreq: 'weekly' },
  { loc: `${SITE_URL}/about`, lastmod: today, priority: '0.6', changefreq: 'monthly' },
  { loc: `${SITE_URL}/privacy`, lastmod: today, priority: '0.3', changefreq: 'yearly' },
  ...categorySlugs.map((slug) => ({
    loc: `${SITE_URL}/categories/${slug}`,
    lastmod: today,
    priority: '0.8',
    changefreq: 'weekly',
  })),
  ...publishedApps.map((app) => ({
    loc: `${SITE_URL}/apps/${app.slug}`,
    lastmod: app.dateAdded || today,
    priority: app.featured ? '0.9' : '0.7',
    changefreq: 'monthly',
  })),
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;

fs.mkdirSync(publicDir, { recursive: true });
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf8');

console.log(
  `\x1b[32m[seo generated]\x1b[0m sitemap.xml (${urls.length} URLs, ${publishedApps.length} published apps) and robots.txt written to public/.`
);
