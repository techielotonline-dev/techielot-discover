import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Instagram,
  Layers,
  ShieldCheck,
  Sparkles,
  Youtube,
} from 'lucide-react';
import { useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { AppCard } from '../components/AppCard';
import { AppEmblem } from '../components/AppEmblem';
import { CategoryIcon } from '../components/CategoryIcon';
import { LicenseBadge } from '../components/LicenseBadge';
import { CATEGORIES } from '../data/categories';
import { SITE_CONFIG } from '../data/site';
import {
  getAppsForCategory,
  getFeaturedApp,
  getLatestApps,
  getPublishedApps,
  getSafeDownloadLabel,
} from '../utils/apps';
import { usePageSeo } from '../utils/seo';

gsap.registerPlugin(useGSAP);

export function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);

  const publishedApps = useMemo(() => getPublishedApps(), []);
  const featuredApp = useMemo(() => getFeaturedApp(), []);
  const latestApps = useMemo(() => getLatestApps(6, featuredApp?.id), [featuredApp?.id]);
  const heroPreviewApps = useMemo(
    () => publishedApps.filter((a) => a.id !== featuredApp?.id).slice(0, 3),
    [publishedApps, featuredApp?.id]
  );

  const openSourceCount = useMemo(
    () => publishedApps.filter((a) => a.isOpenSource === true).length,
    [publishedApps]
  );

  usePageSeo({
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.subtitle,
    path: '/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.siteUrl,
      description: SITE_CONFIG.subtitle,
      potentialAction: {
        '@type': 'SearchAction',
        target: `${SITE_CONFIG.siteUrl}/apps?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
  });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          animate: '(prefers-reduced-motion: no-preference)',
          reduce: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const reduce = Boolean(context.conditions?.reduce);
          if (reduce) {
            gsap.set('.hero-reveal, .hero-stack-card', { autoAlpha: 1, y: 0 });
            return;
          }

          const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
          tl.from('.hero-reveal', {
            y: 22,
            autoAlpha: 0,
            duration: 0.72,
            stagger: 0.08,
            clearProps: 'transform,opacity,visibility',
          }).from(
            '.hero-stack-card',
            {
              y: 26,
              autoAlpha: 0,
              duration: 0.68,
              stagger: 0.09,
              clearProps: 'transform,opacity,visibility',
            },
            '-=0.45'
          );
        }
      );

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  const hasSocialLinks = Boolean(SITE_CONFIG.social.instagram || SITE_CONFIG.social.youtube);

  return (
    <div>
      {/* Hero */}
      <section
        ref={heroRef}
        className="relative overflow-hidden border-b border-subtle-border/70 bg-obsidian"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-subtle-grid bg-grid-sm opacity-45 [mask-image:radial-gradient(ellipse_at_top,black_35%,transparent_80%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-28 left-1/2 h-[340px] w-[760px] -translate-x-1/2 rounded-full bg-electric-blue/10 blur-[120px]"
          aria-hidden="true"
        />

        <div className="editorial-container relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:py-24">
          <div className="lg:col-span-7">
            <div className="hero-reveal inline-flex items-center gap-2 rounded-full border border-subtle-border bg-graphite/90 px-3.5 py-1.5 text-xs font-medium text-muted-slate">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan" aria-hidden="true" />
              Curated software directory · {publishedApps.length} verified listings
            </div>

            <h1 className="hero-reveal mt-6 font-display text-[clamp(2.45rem,5.2vw,4.15rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-soft-white text-balance">
              Technology you didn&apos;t know existed.
            </h1>

            <p className="hero-reveal mt-5 max-w-xl text-base leading-relaxed text-muted-slate sm:text-lg">
              {SITE_CONFIG.subtitle}
            </p>

            <div className="hero-reveal mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/apps"
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-electric-blue px-6 text-sm font-semibold text-soft-white transition-all hover:bg-[#1d4ed8]"
              >
                Explore Discoveries
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/apps?sort=latest"
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-subtle-border bg-graphite px-6 text-sm font-semibold text-soft-white transition-colors hover:border-[#364761] hover:bg-charcoal"
              >
                Latest Apps
              </Link>
            </div>

            <div className="hero-reveal mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-subtle-border/60 pt-6 text-xs text-muted-slate">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
                {openSourceCount} open-source picks
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
                Official developer links only
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
                Windows, Android, Linux &amp; more
              </span>
            </div>
          </div>

          {/* Editorial composition panel */}
          <div className="lg:col-span-5">
            <div className="relative space-y-3.5">
              <div className="hero-stack-card flex items-center justify-between px-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-slate">
                <span className="inline-flex items-center gap-1.5">
                  <Compass className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
                  Index Snapshot
                </span>
                <span>Updated Catalogue</span>
              </div>

              {featuredApp && (
                <Link
                  to={`/apps/${featuredApp.slug}`}
                  className="hero-stack-card group block rounded-2xl border border-[#32435b] bg-charcoal p-5 shadow-elevated transition-colors hover:border-cyan/45"
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan">
                    <span className="inline-flex items-center gap-1.5">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      Spotlight
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted-slate transition-colors group-hover:text-cyan" aria-hidden="true" />
                  </div>
                  <div className="mt-3.5 flex items-center gap-3.5">
                    <AppEmblem app={featuredApp} size="md" />
                    <div className="min-w-0">
                      <p className="truncate font-display text-lg font-bold text-soft-white">
                        {featuredApp.name}
                      </p>
                      <p className="text-xs text-muted-slate">
                        {featuredApp.category} · {featuredApp.platforms.join(', ')}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-muted-slate line-clamp-2">
                    {featuredApp.shortDescription}
                  </p>
                </Link>
              )}

              <div className="grid gap-3">
                {heroPreviewApps.map((app) => (
                  <Link
                    key={app.id}
                    to={`/apps/${app.slug}`}
                    className="hero-stack-card group flex items-center gap-3.5 rounded-xl border border-subtle-border bg-graphite/95 px-4 py-3 transition-colors hover:border-[#364761] hover:bg-charcoal"
                  >
                    <AppEmblem app={app} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-sm font-semibold text-soft-white group-hover:text-cyan">
                        {app.name}
                      </p>
                      <p className="truncate text-xs text-muted-slate">
                        {app.platforms.slice(0, 3).join(' · ')}
                      </p>
                    </div>
                    <LicenseBadge licenseType={app.licenseType} compact />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Discovery */}
      {featuredApp && (
        <section className="editorial-container pt-16 sm:pt-20" aria-labelledby="featured-heading">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan">
                Featured Discovery
              </p>
              <h2
                id="featured-heading"
                className="mt-2 font-display text-2xl font-bold text-soft-white sm:text-3xl"
              >
                Editor&apos;s current pick
              </h2>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-subtle-border bg-graphite shadow-card">
            <div className="grid lg:grid-cols-12">
              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-subtle-border bg-obsidian px-3 py-1 text-xs font-medium text-soft-white">
                      <CategoryIcon slug={featuredApp.categorySlug} className="h-3.5 w-3.5 text-cyan" />
                      {featuredApp.category}
                    </span>
                    <LicenseBadge licenseType={featuredApp.licenseType} />
                  </div>

                  <div className="mt-6 flex items-center gap-4">
                    <AppEmblem app={featuredApp} size="lg" />
                    <div>
                      <h3 className="font-display text-2xl font-extrabold text-soft-white sm:text-3xl">
                        {featuredApp.name}
                      </h3>
                      <p className="mt-1 text-sm text-muted-slate">
                        By {featuredApp.developer}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-slate">
                    {featuredApp.description || featuredApp.shortDescription}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {featuredApp.platforms.map((platform) => (
                      <span
                        key={platform}
                        className="rounded-lg border border-subtle-border bg-obsidian px-3 py-1 text-xs font-medium text-soft-white"
                      >
                        {platform}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    to={`/apps/${featuredApp.slug}`}
                    className="inline-flex h-11 items-center gap-2 rounded-xl bg-soft-white px-5 text-sm font-semibold text-obsidian transition-colors hover:bg-slate-200"
                  >
                    View Details
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  {featuredApp.downloadUrl && (
                    <a
                      href={featuredApp.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-xl border border-subtle-border bg-charcoal px-5 text-sm font-semibold text-soft-white transition-colors hover:border-cyan/45 hover:text-cyan"
                    >
                      {getSafeDownloadLabel(featuredApp)}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              <div className="flex flex-col justify-between border-t border-subtle-border bg-obsidian/70 p-7 sm:p-10 lg:col-span-5 lg:border-l lg:border-t-0">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-slate">
                    Why it stands out
                  </p>
                  <ul className="mt-5 space-y-3.5">
                    {featuredApp.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm leading-relaxed text-soft-white/90">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 rounded-2xl border border-subtle-border bg-graphite p-4 text-xs leading-relaxed text-muted-slate">
                  <p className="font-semibold text-soft-white">License transparency</p>
                  <p className="mt-1">{featuredApp.licenseDetail}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Latest Discoveries */}
      <section className="editorial-container pt-20" aria-labelledby="latest-heading">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan">
              Recently Added
            </p>
            <h2
              id="latest-heading"
              className="mt-2 font-display text-2xl font-bold text-soft-white sm:text-3xl"
            >
              Latest discoveries
            </h2>
          </div>
          <Link
            to="/apps?sort=latest"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan transition-colors hover:text-soft-white"
          >
            View all {publishedApps.length} apps
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {latestApps.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="editorial-container scroll-mt-24 pt-20" aria-labelledby="categories-heading">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan">
              Browse by Focus
            </p>
            <h2
              id="categories-heading"
              className="mt-2 font-display text-2xl font-bold text-soft-white sm:text-3xl"
            >
              Categories
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted-slate">
            Jump straight into platform collections or explore by the problem you want to solve.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((category) => {
            const count = getAppsForCategory(category).length;
            const accentColor =
              category.accent === 'cyan'
                ? 'text-cyan bg-cyan/10 border-cyan/25'
                : category.accent === 'purple'
                  ? 'text-[#a5b4fc] bg-spark-purple/10 border-spark-purple/25'
                  : 'text-[#93c5fd] bg-electric-blue/10 border-electric-blue/25';

            return (
              <Link
                key={category.slug}
                to={`/categories/${category.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-subtle-border bg-graphite p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#364761] hover:bg-charcoal"
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border ${accentColor}`}
                  >
                    <CategoryIcon slug={category.slug} className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-subtle-border bg-obsidian px-2.5 py-0.5 text-xs font-medium text-muted-slate">
                    {count} {count === 1 ? 'app' : 'apps'}
                  </span>
                </div>
                <div className="mt-5">
                  <h3 className="flex items-center justify-between font-display text-base font-bold text-soft-white group-hover:text-cyan">
                    <span>{category.name}</span>
                    <ArrowRight className="h-4 w-4 text-muted-slate transition-transform group-hover:translate-x-0.5 group-hover:text-cyan" aria-hidden="true" />
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-slate">
                    {category.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Social CTA */}
      <section className="editorial-container pt-20" aria-labelledby="social-cta-heading">
        <div className="relative overflow-hidden rounded-3xl border border-subtle-border bg-graphite px-7 py-12 text-center sm:px-12 sm:py-16">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/50 to-transparent"
            aria-hidden="true"
          />
          <img
            src="/images/techielot-logo.png"
            alt="Techielot"
            width={72}
            height={72}
            loading="lazy"
            className="mx-auto mb-5 h-16 w-16 rounded-full object-cover ring-1 ring-subtle-border sm:h-[72px] sm:w-[72px]"
          />
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan">
            Techielot
          </p>
          <h2
            id="social-cta-heading"
            className="mx-auto mt-3 max-w-xl font-display text-3xl font-extrabold tracking-tight text-soft-white sm:text-4xl"
          >
            Keep discovering better technology.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted-slate sm:text-base">
            Every app featured in Techielot videos lands here permanently with verified official destinations, honest licensing notes and direct links.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {SITE_CONFIG.social.instagram ? (
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-electric-blue px-6 text-sm font-semibold text-soft-white transition-colors hover:bg-[#1d4ed8]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                Follow on Instagram
              </a>
            ) : (
              <Link
                to="/apps"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-electric-blue px-6 text-sm font-semibold text-soft-white transition-colors hover:bg-[#1d4ed8]"
              >
                Browse Full Directory
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}

            {SITE_CONFIG.social.youtube ? (
              <a
                href={SITE_CONFIG.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-subtle-border bg-obsidian px-6 text-sm font-semibold text-soft-white transition-colors hover:border-[#364761] hover:bg-charcoal"
              >
                <Youtube className="h-4 w-4" aria-hidden="true" />
                Watch on YouTube
              </a>
            ) : (
              <Link
                to="/about"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-subtle-border bg-obsidian px-6 text-sm font-semibold text-soft-white transition-colors hover:border-[#364761] hover:bg-charcoal"
              >
                About Techielot
              </Link>
            )}
          </div>

          {!hasSocialLinks && (
            <p className="mt-5 text-xs text-muted-slate/80">
              Official Instagram and YouTube profile links can be added in <code className="rounded bg-obsidian px-1.5 py-0.5 font-mono text-[11px]">src/data/site.ts</code> once verified.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
