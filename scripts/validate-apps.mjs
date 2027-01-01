import fs from 'node:fs';
import path from 'node:path';

const appsPath = path.resolve(process.cwd(), 'src/data/apps.json');

const ALLOWED_LICENSES = new Set([
  'Free and Open Source',
  'Freeware',
  'Freemium',
  'Paid',
  'Unknown / Unverified',
]);

const ALLOWED_CATEGORY_SLUGS = new Set([
  'gaming',
  'productivity',
  'privacy-security',
  'media-entertainment',
  'internet-browsers',
  'utilities',
  'developer-tools',
]);

const REQUIRED_STRING_FIELDS = [
  'id',
  'name',
  'slug',
  'shortDescription',
  'category',
  'categorySlug',
  'licenseType',
  'dateAdded',
];

function fail(message) {
  console.error(`\x1b[31m[apps validation failed]\x1b[0m ${message}`);
  process.exit(1);
}

let raw;
try {
  raw = fs.readFileSync(appsPath, 'utf8');
} catch (err) {
  fail(`Could not read ${appsPath}: ${err.message}`);
}

let apps;
try {
  apps = JSON.parse(raw);
} catch (err) {
  fail(`Malformed JSON in src/data/apps.json: ${err.message}`);
}

if (!Array.isArray(apps)) {
  fail('src/data/apps.json must be a top-level JSON array.');
}

const ids = new Set();
const slugs = new Set();
let publishedCount = 0;
let featuredCount = 0;

apps.forEach((app, idx) => {
  const label = `entry #${idx + 1} (${app?.name || app?.id || 'unnamed'})`;

  if (!app || typeof app !== 'object') {
    fail(`${label}: must be an object.`);
  }

  for (const field of REQUIRED_STRING_FIELDS) {
    if (typeof app[field] !== 'string' || !app[field].trim()) {
      fail(`${label}: missing or empty required string field "${field}".`);
    }
  }

  if (ids.has(app.id)) fail(`${label}: duplicate id "${app.id}".`);
  if (slugs.has(app.slug)) fail(`${label}: duplicate slug "${app.slug}".`);
  ids.add(app.id);
  slugs.add(app.slug);

  if (!/^[a-z0-9-]+$/.test(app.slug)) {
    fail(`${label}: slug "${app.slug}" must only contain lowercase letters, numbers, and hyphens.`);
  }

  if (!ALLOWED_CATEGORY_SLUGS.has(app.categorySlug)) {
    fail(`${label}: invalid categorySlug "${app.categorySlug}".`);
  }

  if (!ALLOWED_LICENSES.has(app.licenseType)) {
    fail(`${label}: invalid licenseType "${app.licenseType}".`);
  }

  if (!Array.isArray(app.platforms) || app.platforms.length === 0) {
    fail(`${label}: "platforms" must be a non-empty array.`);
  }

  if (!Array.isArray(app.tags)) {
    fail(`${label}: "tags" must be an array.`);
  }

  if (!Array.isArray(app.screenshots)) {
    fail(`${label}: "screenshots" must be an array.`);
  }

  if (typeof app.published !== 'boolean') {
    fail(`${label}: "published" must be a boolean.`);
  }

  if (typeof app.featured !== 'boolean') {
    fail(`${label}: "featured" must be a boolean.`);
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(app.dateAdded)) {
    fail(`${label}: "dateAdded" must follow YYYY-MM-DD format.`);
  }

  for (const urlField of ['officialWebsite', 'downloadUrl', 'repositoryUrl', 'instagramUrl', 'youtubeUrl']) {
    const val = app[urlField];
    if (val && typeof val === 'string') {
      try {
        const parsed = new URL(val);
        if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
          fail(`${label}: "${urlField}" must use http or https protocol.`);
        }
      } catch {
        fail(`${label}: "${urlField}" is not a valid URL (${val}).`);
      }
    }
  }

  if (app.published) publishedCount += 1;
  if (app.published && app.featured) featuredCount += 1;
});

if (featuredCount === 0 && publishedCount > 0) {
  console.warn(
    '\x1b[33m[apps validation warning]\x1b[0m No published app has featured=true; the homepage will automatically fall back to the latest published app.'
  );
}

console.log(
  `\x1b[32m[apps validation passed]\x1b[0m ${apps.length} total entries, ${publishedCount} published, ${featuredCount} featured.`
);
