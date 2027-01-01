import appsRaw from '../data/apps.json';
import { AppEntry, CategoryDefinition, LicenseType, Platform } from '../types/app';
import { getCategoryBySlug } from '../data/categories';

const allApps = appsRaw as AppEntry[];

/**
 * Only returns published applications so drafts never appear publicly.
 */
export function getPublishedApps(): AppEntry[] {
  return allApps
    .filter((app) => app.published === true)
    .sort((a, b) => b.dateAdded.localeCompare(a.dateAdded));
}

export function getFeaturedApp(): AppEntry | undefined {
  const published = getPublishedApps();
  return published.find((app) => app.featured) || published[0];
}

export function getLatestApps(limit = 6, excludeId?: string): AppEntry[] {
  const published = getPublishedApps().filter((app) => app.id !== excludeId);
  return published.slice(0, limit);
}

export function getAppBySlug(slug: string): AppEntry | undefined {
  return getPublishedApps().find((app) => app.slug === slug);
}

export function getAppsForCategory(category: CategoryDefinition): AppEntry[] {
  const published = getPublishedApps();
  if (category.filterMode === 'platform' && category.platformMatch) {
    return published.filter((app) => app.platforms.includes(category.platformMatch!));
  }
  return published.filter((app) => app.categorySlug === category.slug);
}

export function getAppsByCategorySlug(slug: string): AppEntry[] {
  const cat = getCategoryBySlug(slug);
  if (!cat) return [];
  return getAppsForCategory(cat);
}

export function getRelatedApps(app: AppEntry, limit = 3): AppEntry[] {
  const published = getPublishedApps().filter((item) => item.id !== app.id);

  const scored = published.map((candidate) => {
    let score = 0;
    if (candidate.categorySlug === app.categorySlug) score += 4;
    const sharedTags = candidate.tags.filter((tag) => app.tags.includes(tag));
    score += sharedTags.length * 2;
    const sharedPlatforms = candidate.platforms.filter((p) => app.platforms.includes(p));
    score += sharedPlatforms.length;
    return { candidate, score };
  });

  return scored
    .sort((a, b) => b.score - a.score || b.candidate.dateAdded.localeCompare(a.candidate.dateAdded))
    .slice(0, limit)
    .map((entry) => entry.candidate);
}

export function getAllPlatforms(): Platform[] {
  const set = new Set<Platform>();
  getPublishedApps().forEach((app) => app.platforms.forEach((p) => set.add(p)));
  const preferredOrder: Platform[] = [
    'Windows',
    'Android',
    'Linux',
    'macOS',
    'iOS',
    'Web',
    'Fire OS',
  ];
  return preferredOrder.filter((p) => set.has(p));
}

export function getAllLicenseTypes(): LicenseType[] {
  const set = new Set<LicenseType>();
  getPublishedApps().forEach((app) => set.add(app.licenseType));
  return Array.from(set);
}

export type SortOption = 'latest' | 'alphabetical' | 'featured';

export interface FilterParams {
  query: string;
  category: string;
  platform: string;
  license: string;
  sort: SortOption;
}

export function filterAndSortApps(apps: AppEntry[], params: FilterParams): AppEntry[] {
  const q = params.query.trim().toLowerCase();

  const filtered = apps.filter((app) => {
    if (params.category && params.category !== 'all') {
      const cat = getCategoryBySlug(params.category);
      if (cat?.filterMode === 'platform' && cat.platformMatch) {
        if (!app.platforms.includes(cat.platformMatch)) return false;
      } else if (app.categorySlug !== params.category && app.category.toLowerCase() !== params.category.toLowerCase()) {
        return false;
      }
    }

    if (params.platform && params.platform !== 'all') {
      if (!app.platforms.some((p) => p.toLowerCase() === params.platform.toLowerCase())) {
        return false;
      }
    }

    if (params.license && params.license !== 'all') {
      if (app.licenseType.toLowerCase() !== params.license.toLowerCase()) {
        return false;
      }
    }

    if (q) {
      const haystack = [
        app.name,
        app.shortDescription,
        app.description,
        app.category,
        app.developer,
        app.licenseType,
        app.licenseDetail,
        ...app.platforms,
        ...app.tags,
      ]
        .join(' ')
        .toLowerCase();

      if (!haystack.includes(q)) return false;
    }

    return true;
  });

  return [...filtered].sort((a, b) => {
    if (params.sort === 'alphabetical') {
      return a.name.localeCompare(b.name);
    }
    if (params.sort === 'featured') {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return b.dateAdded.localeCompare(a.dateAdded);
    }
    return b.dateAdded.localeCompare(a.dateAdded);
  });
}

export function formatDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getSafeDownloadLabel(app: AppEntry): string {
  if (app.downloadLabel) return app.downloadLabel;
  if (app.downloadUrl && app.downloadUrl.includes('github.com')) {
    return 'View GitHub Repository';
  }
  return 'Visit Official Website';
}

export function getAppMonogram(name: string): string {
  const words = name
    .replace(/[^a-zA-Z0-9\s-]/g, '')
    .split(/[\s-]+/)
    .filter(Boolean);
  if (words.length === 0) return 'TD';
  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }
  return (words[0][0] + words[1][0]).toUpperCase();
}
