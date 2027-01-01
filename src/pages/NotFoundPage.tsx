import { ArrowLeft, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePageSeo } from '../utils/seo';

export function NotFoundPage() {
  usePageSeo({
    title: 'Page Not Found',
    description: 'The page you are looking for could not be found on Techielot Discover.',
    path: '/404',
  });

  return (
    <div className="editorial-container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-subtle-border bg-graphite text-cyan">
        <Compass className="h-7 w-7" aria-hidden="true" />
      </span>
      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-cyan">Error 404</p>
      <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-soft-white sm:text-4xl">
        This discovery moved or doesn&apos;t exist
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-slate">
        Check the URL or head back to explore the curated Techielot Discover software catalogue.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex h-11 items-center gap-2 rounded-xl bg-electric-blue px-6 text-sm font-semibold text-soft-white transition-colors hover:bg-[#1d4ed8]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <Link
          to="/apps"
          className="inline-flex h-11 items-center gap-2 rounded-xl border border-subtle-border bg-graphite px-6 text-sm font-semibold text-soft-white transition-colors hover:bg-charcoal"
        >
          Explore Apps
        </Link>
      </div>
    </div>
  );
}
