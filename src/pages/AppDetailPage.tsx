import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Code2,
  ExternalLink,
  Globe,
  Info,
  Instagram,
  Layers,
  Tag,
  Youtube,
} from 'lucide-react';
import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AppCard } from '../components/AppCard';
import { AppEmblem } from '../components/AppEmblem';
import { LicenseBadge } from '../components/LicenseBadge';
import { SITE_CONFIG } from '../data/site';
import { formatDate, getAppBySlug, getRelatedApps, getSafeDownloadLabel } from '../utils/apps';
import { usePageSeo } from '../utils/seo';
import { NotFoundPage } from './NotFoundPage';

export function AppDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const app = slug ? getAppBySlug(slug) : undefined;
  const related = useMemo(() => (app ? getRelatedApps(app, 3) : []), [app]);

  const jsonLd = useMemo(() => {
    if (!app) return null;
    return {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: app.name,
      applicationCategory: app.category,
      operatingSystem: app.platforms.join(', '),
      description: app.description || app.shortDescription,
      url: app.officialWebsite || app.downloadUrl || `${SITE_CONFIG.siteUrl}/apps/${app.slug}`,
      author: app.developer ? { '@type': 'Organization', name: app.developer } : undefined,
      offers:
        app.licenseType === 'Free and Open Source' || app.licenseType === 'Freeware'
          ? { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
          : undefined,
    };
  }, [app]);

  usePageSeo({
    title: app ? app.name : 'Application Not Found',
    description: app
      ? app.shortDescription
      : 'This application could not be found in the Techielot Discover catalogue.',
    path: app ? `/apps/${app.slug}` : '/apps',
    type: 'article',
    jsonLd,
  });

  if (!app) {
    return <NotFoundPage />;
  }

  const primaryUrl = app.downloadUrl || app.officialWebsite || app.repositoryUrl;
  const primaryLabel = getSafeDownloadLabel(app);
  const showWebsiteButton = app.officialWebsite && app.officialWebsite !== primaryUrl;
  const showRepoButton = app.repositoryUrl && app.repositoryUrl !== primaryUrl;

  return (
    <article className="editorial-container py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-muted-slate">
        <Link to="/apps" className="inline-flex items-center gap-1.5 transition-colors hover:text-cyan">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Catalogue
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          to={`/categories/${app.categorySlug}`}
          className="transition-colors hover:text-cyan"
        >
          {app.category}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-soft-white">{app.name}</span>
      </nav>

      {/* Header card */}
      <header className="rounded-3xl border border-subtle-border bg-graphite p-6 sm:p-10 shadow-card">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <AppEmblem app={app} size="lg" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  to={`/categories/${app.categorySlug}`}
                  className="rounded-full border border-subtle-border bg-obsidian px-3 py-0.5 text-xs font-medium text-muted-slate transition-colors hover:border-cyan/40 hover:text-cyan"
                >
                  {app.category}
                </Link>
                <LicenseBadge licenseType={app.licenseType} />
                {app.linkStatus === 'verified' ? (
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    Official link verified
                  </span>
                ) : (
                  <span className="rounded-full border border-amber-500/25 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-300">
                    Link verification pending
                  </span>
                )}
              </div>

              <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-soft-white sm:text-4xl">
                {app.name}
              </h1>
              <p className="mt-1.5 text-sm text-muted-slate">
                Developed by <span className="font-medium text-soft-white">{app.developer || 'Unknown'}</span>
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-soft-white/90">
                {app.shortDescription}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row lg:w-64 lg:shrink-0 lg:flex-col">
            {primaryUrl && (
              <a
                href={primaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-electric-blue px-5 text-sm font-semibold text-soft-white transition-colors hover:bg-[#1d4ed8]"
              >
                {primaryLabel}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {showWebsiteButton && (
              <a
                href={app.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-subtle-border bg-obsidian px-5 text-sm font-semibold text-soft-white transition-colors hover:border-[#364761] hover:bg-charcoal"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
                Visit Official Website
              </a>
            )}
            {showRepoButton && (
              <a
                href={app.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-subtle-border bg-obsidian px-5 text-sm font-semibold text-soft-white transition-colors hover:border-[#364761] hover:bg-charcoal"
              >
                <Code2 className="h-4 w-4" aria-hidden="true" />
                View Source Code
              </a>
            )}
          </div>
        </div>

        {app.securityNote && (
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
            <p className="leading-relaxed">{app.securityNote}</p>
          </div>
        )}
      </header>

      {/* Body Grid */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          <section className="rounded-2xl border border-subtle-border bg-graphite p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-soft-white">Overview</h2>
            <p className="mt-3 text-sm leading-7 text-muted-slate sm:text-base">
              {app.description || app.shortDescription}
            </p>
          </section>

          {app.features.length > 0 && (
            <section className="rounded-2xl border border-subtle-border bg-graphite p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-soft-white">Key features</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {app.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 rounded-xl border border-subtle-border/80 bg-obsidian/60 p-4 text-sm leading-relaxed text-soft-white/90"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Screenshots — strictly authentic only */}
          <section className="rounded-2xl border border-subtle-border bg-graphite p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-xl font-bold text-soft-white">Screenshots</h2>
              {app.officialWebsite && (
                <a
                  href={app.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-cyan hover:underline"
                >
                  View on official site
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              )}
            </div>

            {app.screenshots && app.screenshots.length > 0 ? (
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {app.screenshots.map((src, index) => (
                  <figure
                    key={src}
                    className="overflow-hidden rounded-xl border border-subtle-border bg-obsidian"
                  >
                    <img
                      src={src}
                      alt={`${app.name} official screenshot ${index + 1}`}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </figure>
                ))}
              </div>
            ) : (
              <div className="mt-4 flex flex-col items-center justify-center rounded-2xl border border-dashed border-subtle-border bg-obsidian/60 px-6 py-12 text-center">
                <AppEmblem app={app} size="lg" />
                <p className="mt-4 font-display text-sm font-semibold text-soft-white">
                  Authentic preview available on the official project page
                </p>
                <p className="mt-1.5 max-w-md text-xs leading-relaxed text-muted-slate">
                  Techielot Discover never generates fake interface mockups. Visit the developer&apos;s official website or repository to inspect live screenshots and releases.
                </p>
              </div>
            )}
          </section>

          {app.installNote && (
            <section className="rounded-2xl border border-subtle-border bg-graphite p-6 sm:p-8">
              <div className="flex items-center gap-2 text-cyan">
                <Info className="h-4 w-4" aria-hidden="true" />
                <h2 className="font-display text-xl font-bold text-soft-white">Installation &amp; setup</h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-slate">{app.installNote}</p>
            </section>
          )}
        </div>

        {/* Sidebar Metadata */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded-2xl border border-subtle-border bg-graphite p-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-slate">
              Technical metadata
            </h2>

            <dl className="mt-4 space-y-4 text-sm">
              <div className="border-b border-subtle-border/60 pb-3.5">
                <dt className="flex items-center gap-1.5 text-xs font-medium text-muted-slate">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  Supported platforms
                </dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {app.platforms.map((platform) => (
                    <span
                      key={platform}
                      className="rounded-md border border-subtle-border bg-obsidian px-2.5 py-1 text-xs font-medium text-soft-white"
                    >
                      {platform}
                    </span>
                  ))}
                </dd>
              </div>

              <div className="border-b border-subtle-border/60 pb-3.5">
                <dt className="text-xs font-medium text-muted-slate">License classification</dt>
                <dd className="mt-2 space-y-2">
                  <LicenseBadge licenseType={app.licenseType} />
                  {app.licenseDetail && (
                    <p className="text-xs leading-relaxed text-muted-slate">{app.licenseDetail}</p>
                  )}
                </dd>
              </div>

              <div className="border-b border-subtle-border/60 pb-3.5">
                <dt className="text-xs font-medium text-muted-slate">Open source status</dt>
                <dd className="mt-1 font-medium text-soft-white">
                  {app.isOpenSource === true
                    ? 'Open source'
                    : app.isOpenSource === false
                      ? 'Closed source / proprietary'
                      : 'Unverified'}
                </dd>
              </div>

              <div>
                <dt className="flex items-center gap-1.5 text-xs font-medium text-muted-slate">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  Added to catalogue
                </dt>
                <dd className="mt-1 font-medium text-soft-white">{formatDate(app.dateAdded)}</dd>
              </div>
            </dl>
          </div>

          {(app.instagramUrl || app.youtubeUrl) && (
            <div className="rounded-2xl border border-subtle-border bg-graphite p-6">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-slate">
                Featured Techielot Video
              </h2>
              <div className="mt-4 flex flex-col gap-2.5">
                {app.instagramUrl && (
                  <a
                    href={app.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-subtle-border bg-obsidian px-4 text-sm font-medium text-soft-white transition-colors hover:border-cyan/40 hover:text-cyan"
                  >
                    <Instagram className="h-4 w-4" aria-hidden="true" />
                    Watch Instagram Reel
                  </a>
                )}
                {app.youtubeUrl && (
                  <a
                    href={app.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-subtle-border bg-obsidian px-4 text-sm font-medium text-soft-white transition-colors hover:border-cyan/40 hover:text-cyan"
                  >
                    <Youtube className="h-4 w-4" aria-hidden="true" />
                    Watch on YouTube
                  </a>
                )}
              </div>
            </div>
          )}

          {app.tags.length > 0 && (
            <div className="rounded-2xl border border-subtle-border bg-graphite p-6">
              <h2 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-muted-slate">
                <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                Tags
              </h2>
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {app.tags.map((tag) => (
                  <Link
                    key={tag}
                    to={`/apps?q=${encodeURIComponent(tag)}`}
                    className="rounded-lg border border-subtle-border bg-obsidian px-2.5 py-1 text-xs text-muted-slate transition-colors hover:border-cyan/40 hover:text-cyan"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            </div>
          )}

          <p className="px-1 text-xs leading-relaxed text-muted-slate/80">
            External links open in a new tab directly to the official developer site or repository. Techielot Discover does not host third-party installers.
          </p>
        </aside>
      </div>

      {/* Related Apps */}
      {related.length > 0 && (
        <section className="mt-20 border-t border-subtle-border pt-14" aria-labelledby="related-heading">
          <h2 id="related-heading" className="font-display text-2xl font-bold text-soft-white">
            Related discoveries
          </h2>
          <p className="mt-1.5 text-sm text-muted-slate">
            Similar tools across {app.category} and compatible platforms.
          </p>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <AppCard key={item.id} app={item} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
