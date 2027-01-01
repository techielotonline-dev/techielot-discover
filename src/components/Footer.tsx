import { Instagram, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data/categories';
import { SITE_CONFIG } from '../data/site';
import { BrandMark } from './BrandMark';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-subtle-border bg-graphite/60">
      <div className="editorial-container py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="group inline-flex" aria-label="Techielot Discover Home">
              <BrandMark />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-slate">
              {SITE_CONFIG.subtitle}
            </p>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-muted-slate/80">
              {SITE_CONFIG.maintainerNote}
            </p>

            {(SITE_CONFIG.social.instagram || SITE_CONFIG.social.youtube) && (
              <div className="mt-5 flex items-center gap-2.5">
                {SITE_CONFIG.social.instagram && (
                  <a
                    href={SITE_CONFIG.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-subtle-border bg-obsidian px-3 py-2 text-xs font-medium text-soft-white transition-colors hover:border-cyan/40"
                  >
                    <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                    Instagram
                  </a>
                )}
                {SITE_CONFIG.social.youtube && (
                  <a
                    href={SITE_CONFIG.social.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-subtle-border bg-obsidian px-3 py-2 text-xs font-medium text-soft-white transition-colors hover:border-cyan/40"
                  >
                    <Youtube className="h-3.5 w-3.5" aria-hidden="true" />
                    YouTube
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-soft-white">
              Categories
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/categories/${cat.slug}`}
                    className="text-sm text-muted-slate transition-colors hover:text-cyan"
                  >
                    {cat.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-soft-white">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link to="/apps" className="text-sm text-muted-slate transition-colors hover:text-cyan">
                  Explore All Apps
                </Link>
              </li>
              <li>
                <Link
                  to="/apps?sort=latest"
                  className="text-sm text-muted-slate transition-colors hover:text-cyan"
                >
                  Latest Discoveries
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm text-muted-slate transition-colors hover:text-cyan">
                  About Techielot
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-sm text-muted-slate transition-colors hover:text-cyan">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-subtle-border/80 pt-6 text-xs text-muted-slate sm:flex-row sm:items-center">
          <p>© {year} Techielot Discover. All rights reserved.</p>
          <p>Always verify downloads directly from official developer websites and repositories.</p>
        </div>
      </div>
    </footer>
  );
}
