import { RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AppCard } from '../components/AppCard';
import { CATEGORIES } from '../data/categories';
import {
  filterAndSortApps,
  getAllLicenseTypes,
  getAllPlatforms,
  getPublishedApps,
  SortOption,
} from '../utils/apps';
import { usePageSeo } from '../utils/seo';

export function ExplorePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const query = searchParams.get('q') || '';
  const category = searchParams.get('category') || 'all';
  const platform = searchParams.get('platform') || 'all';
  const license = searchParams.get('license') || 'all';
  const sort = (searchParams.get('sort') as SortOption) || 'latest';

  const publishedApps = useMemo(() => getPublishedApps(), []);
  const platforms = useMemo(() => getAllPlatforms(), []);
  const licenses = useMemo(() => getAllLicenseTypes(), []);

  const filteredApps = useMemo(
    () =>
      filterAndSortApps(publishedApps, {
        query,
        category,
        platform,
        license,
        sort: ['latest', 'alphabetical', 'featured'].includes(sort) ? sort : 'latest',
      }),
    [publishedApps, query, category, platform, license, sort]
  );

  const activeFilterCount =
    (category !== 'all' ? 1 : 0) +
    (platform !== 'all' ? 1 : 0) +
    (license !== 'all' ? 1 : 0) +
    (query.trim() ? 1 : 0);

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all' || (key === 'sort' && value === 'latest')) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSearchParams({}, { replace: true });
  };

  usePageSeo({
    title: 'Explore Apps',
    description:
      'Browse and filter the complete Techielot Discover directory of useful apps, open-source tools, Windows utilities, Android picks and hidden software gems.',
    path: '/apps',
  });

  return (
    <div className="editorial-container py-12 sm:py-16">
      <div className="flex flex-col gap-4 border-b border-subtle-border pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan">
            Software Directory
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-soft-white sm:text-4xl">
            Explore discoveries
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-slate sm:text-base">
            Search by name, feature, platform, developer or license. Every entry links straight to official developer sources.
          </p>
        </div>
        <div className="text-sm font-medium text-muted-slate">
          Showing <span className="font-semibold text-soft-white">{filteredApps.length}</span> of{' '}
          {publishedApps.length} apps
        </div>
      </div>

      {/* Controls Bar */}
      <div className="mt-8 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-slate"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => updateParam('q', e.target.value)}
              placeholder="Search apps, tags, platforms, developers..."
              aria-label="Search applications"
              className="h-11 w-full rounded-xl border border-subtle-border bg-graphite pl-10 pr-9 text-sm text-soft-white placeholder:text-muted-slate focus:border-cyan focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => updateParam('q', '')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-slate hover:bg-charcoal hover:text-soft-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-subtle-border bg-graphite px-4 text-sm font-medium text-soft-white transition-colors hover:bg-charcoal sm:flex-none lg:hidden"
              aria-expanded={mobileFiltersOpen}
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              Filters
              {activeFilterCount > 0 && (
                <span className="rounded-full bg-cyan/20 px-1.5 py-0.5 text-[11px] font-semibold text-cyan">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <select
              value={sort}
              onChange={(e) => updateParam('sort', e.target.value)}
              aria-label="Sort applications"
              className="h-11 rounded-xl border border-subtle-border bg-graphite px-3.5 text-sm font-medium text-soft-white focus:border-cyan focus:outline-none"
            >
              <option value="latest">Sort: Latest</option>
              <option value="alphabetical">Sort: A to Z</option>
              <option value="featured">Sort: Featured</option>
            </select>
          </div>
        </div>

        {/* Filter Row */}
        <div
          className={`${
            mobileFiltersOpen ? 'grid' : 'hidden'
          } gap-3 rounded-2xl border border-subtle-border bg-graphite/80 p-4 lg:grid lg:grid-cols-12 lg:items-center`}
        >
          <div className="lg:col-span-4">
            <label htmlFor="filter-category" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-slate">
              Category
            </label>
            <select
              id="filter-category"
              value={category}
              onChange={(e) => updateParam('category', e.target.value)}
              className="h-10 w-full rounded-lg border border-subtle-border bg-obsidian px-3 text-sm text-soft-white focus:border-cyan focus:outline-none"
            >
              <option value="all">All categories</option>
              {CATEGORIES.map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-3">
            <label htmlFor="filter-platform" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-slate">
              Platform
            </label>
            <select
              id="filter-platform"
              value={platform}
              onChange={(e) => updateParam('platform', e.target.value)}
              className="h-10 w-full rounded-lg border border-subtle-border bg-obsidian px-3 text-sm text-soft-white focus:border-cyan focus:outline-none"
            >
              <option value="all">All platforms</option>
              {platforms.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-3">
            <label htmlFor="filter-license" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-slate">
              License
            </label>
            <select
              id="filter-license"
              value={license}
              onChange={(e) => updateParam('license', e.target.value)}
              className="h-10 w-full rounded-lg border border-subtle-border bg-obsidian px-3 text-sm text-soft-white focus:border-cyan focus:outline-none"
            >
              <option value="all">All licenses</option>
              {licenses.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end lg:col-span-2 lg:pt-5">
            <button
              type="button"
              onClick={resetFilters}
              disabled={activeFilterCount === 0 && sort === 'latest'}
              className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg border border-subtle-border bg-charcoal px-3 text-xs font-semibold text-soft-white transition-colors hover:border-cyan/40 hover:text-cyan disabled:cursor-not-allowed disabled:opacity-40"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      {filteredApps.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-subtle-border bg-graphite px-6 py-16 text-center">
          <p className="font-display text-xl font-bold text-soft-white">No apps match those filters</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-slate">
            Try removing one of your active filters or searching with a broader keyword.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 inline-flex h-10 items-center gap-2 rounded-xl bg-electric-blue px-5 text-sm font-semibold text-soft-white transition-colors hover:bg-[#1d4ed8]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset all filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredApps.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      )}
    </div>
  );
}
