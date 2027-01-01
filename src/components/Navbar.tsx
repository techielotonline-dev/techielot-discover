import { Instagram, Menu, Search, X, Youtube } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '../data/site';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  onOpenSearch: () => void;
}

const navItems = [
  { label: 'Discover', to: '/apps' },
  { label: 'Categories', to: '/#categories' },
  { label: 'Latest', to: '/apps?sort=latest' },
  { label: 'About', to: '/about' },
];

export function Navbar({ onOpenSearch }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenSearch();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onOpenSearch]);

  const hasSocial = Boolean(SITE_CONFIG.social.instagram || SITE_CONFIG.social.youtube);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        scrolled
          ? 'border-subtle-border bg-obsidian/90 backdrop-blur-md'
          : 'border-subtle-border/40 bg-obsidian/70 backdrop-blur-sm'
      }`}
    >
      <div className="editorial-container flex h-16 items-center justify-between gap-4">
        <Link to="/" className="group shrink-0 focus-visible:rounded-lg" aria-label="Techielot Discover Home">
          <BrandMark />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {navItems.map((item) => {
            if (item.to.startsWith('/#')) {
              return (
                <a
                  key={item.label}
                  href={item.to}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-muted-slate transition-colors hover:bg-graphite hover:text-soft-white"
                >
                  {item.label}
                </a>
              );
            }
            const isActive =
              item.label === 'Latest'
                ? location.pathname === '/apps' && location.search.includes('sort=latest')
                : item.label === 'Discover'
                  ? location.pathname === '/apps' && !location.search.includes('sort=latest')
                  : location.pathname === item.to;

            return (
              <NavLink
                key={item.label}
                to={item.to}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-graphite text-soft-white'
                    : 'text-muted-slate hover:bg-graphite hover:text-soft-white'
                }`}
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-subtle-border bg-graphite px-3 text-sm text-muted-slate transition-colors hover:border-[#364761] hover:text-soft-white"
            aria-label="Open search"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded border border-subtle-border bg-obsidian px-1.5 py-0.5 font-mono text-[10px] text-muted-slate lg:inline">
              ⌘K
            </kbd>
          </button>

          {hasSocial && (
            <div className="hidden items-center gap-1 border-l border-subtle-border pl-2 lg:flex">
              {SITE_CONFIG.social.instagram && (
                <a
                  href={SITE_CONFIG.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-slate transition-colors hover:bg-graphite hover:text-soft-white"
                  aria-label="Techielot on Instagram"
                >
                  <Instagram className="h-4 w-4" />
                </a>
              )}
              {SITE_CONFIG.social.youtube && (
                <a
                  href={SITE_CONFIG.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-slate transition-colors hover:bg-graphite hover:text-soft-white"
                  aria-label="Techielot on YouTube"
                >
                  <Youtube className="h-4 w-4" />
                </a>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-subtle-border bg-graphite text-soft-white transition-colors hover:bg-charcoal md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-subtle-border bg-obsidian md:hidden">
          <nav className="editorial-container flex flex-col gap-1 py-4" aria-label="Mobile navigation">
            {navItems.map((item) =>
              item.to.startsWith('/#') ? (
                <a
                  key={item.label}
                  href={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-muted-slate transition-colors hover:bg-graphite hover:text-soft-white"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-muted-slate transition-colors hover:bg-graphite hover:text-soft-white"
                >
                  {item.label}
                </Link>
              )
            )}
            <Link
              to="/privacy"
              className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-muted-slate transition-colors hover:bg-graphite hover:text-soft-white"
            >
              Privacy Policy
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
