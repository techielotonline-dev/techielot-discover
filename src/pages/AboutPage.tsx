import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../data/site';
import { usePageSeo } from '../utils/seo';

export function AboutPage() {
  usePageSeo({
    title: 'About Techielot',
    description:
      'Learn how Techielot Discover curates useful applications, open-source alternatives and hidden technology gems with verified official destinations.',
    path: '/about',
  });

  return (
    <div className="editorial-container py-14 sm:py-20">
      <div className="max-w-3xl">
        <div className="flex items-center gap-4">
          <img
            src="/images/techielot-logo.png"
            alt="Techielot official logo"
            width={64}
            height={64}
            className="h-14 w-14 rounded-full object-cover ring-1 ring-subtle-border sm:h-16 sm:w-16"
          />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan">About</p>
            <p className="mt-0.5 font-display text-lg font-bold text-soft-white">Techielot Discover</p>
          </div>
        </div>
        <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-soft-white sm:text-5xl">
          A permanent home for technology worth discovering.
        </h1>
        <p className="mt-5 text-base leading-relaxed text-muted-slate sm:text-lg">
          Techielot Discover is an independent software discovery platform created to organize the genuinely useful apps, clever tools and open-source alternatives featured across Techielot channels — accessible to anyone directly from the web, without needing to scroll back through short-form feeds.
        </p>
      </div>

      <div className="mt-14 grid gap-5 md:grid-cols-3">
        <div className="rounded-2xl border border-subtle-border bg-graphite p-6">
          <Sparkles className="h-5 w-5 text-cyan" aria-hidden="true" />
          <h2 className="mt-4 font-display text-lg font-bold text-soft-white">Curated, not cluttered</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-slate">
            We highlight practical tools that solve real digital problems instead of inflating the catalogue with throwaway listings.
          </p>
        </div>

        <div className="rounded-2xl border border-subtle-border bg-graphite p-6">
          <ShieldCheck className="h-5 w-5 text-cyan" aria-hidden="true" />
          <h2 className="mt-4 font-display text-lg font-bold text-soft-white">Honest licensing</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-slate">
            Freeware is not labeled open source. We clearly distinguish FOSS, freemium, freeware, paid and unverified software based on primary sources.
          </p>
        </div>

        <div className="rounded-2xl border border-subtle-border bg-graphite p-6">
          <CheckCircle2 className="h-5 w-5 text-cyan" aria-hidden="true" />
          <h2 className="mt-4 font-display text-lg font-bold text-soft-white">Official links only</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-slate">
            We do not re-host third-party installers or route visitors through ad-heavy mirror sites. Every button leads straight to the developer&apos;s official page or repository.
          </p>
        </div>
      </div>

      <div className="mt-12 rounded-3xl border border-subtle-border bg-graphite p-7 sm:p-10">
        <h2 className="font-display text-2xl font-bold text-soft-white">Independence notice</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-slate">
          {SITE_CONFIG.maintainerNote} All product names, trademarks and software rights belong to their respective developers and organizations. If a listing contains outdated information or an incorrect destination, please contact Techielot to have it updated promptly.
        </p>
        <div className="mt-7">
          <Link
            to="/apps"
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-electric-blue px-6 text-sm font-semibold text-soft-white transition-colors hover:bg-[#1d4ed8]"
          >
            Explore the Catalogue
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
