import { ArrowRight, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { filterAndSortApps, getPublishedApps } from '../utils/apps';
import { AppEmblem } from './AppEmblem';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const publishedApps = useMemo(() => getPublishedApps(), []);
  const results = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) return publishedApps.slice(0, 6);
    return filterAndSortApps(publishedApps, {
      query: trimmed,
      category: 'all',
      platform: 'all',
      license: 'all',
      sort: 'featured',
    }).slice(0, 8);
  }, [publishedApps, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      const timer = setTimeout(() => inputRef.current?.focus(), 40);
      document.body.style.overflow = 'hidden';
      return () => {
        clearTimeout(timer);
        document.body.style.overflow = '';
      };
    }
    return undefined;
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const goToExplore = () => {
    const encoded = encodeURIComponent(query.trim());
    onClose();
    navigate(encoded ? `/apps?q=${encoded}` : '/apps');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-[12vh] backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Search Techielot Discover catalogue"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-subtle-border bg-graphite shadow-elevated"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-subtle-border px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-muted-slate" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && query.trim()) {
                goToExplore();
              }
            }}
            placeholder="Search apps, platforms, developers, tags..."
            className="w-full bg-transparent text-sm text-soft-white placeholder:text-muted-slate focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-muted-slate transition-colors hover:bg-charcoal hover:text-soft-white"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-slate">
            {query.trim() ? `Matches (${results.length})` : 'Recent Discoveries'}
          </div>

          {results.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="text-sm font-medium text-soft-white">No matching apps found</p>
              <p className="mt-1 text-xs text-muted-slate">
                Try another keyword, platform (e.g. Windows, Android), or license type.
              </p>
            </div>
          ) : (
            <ul className="space-y-1">
              {results.map((app) => (
                <li key={app.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate(`/apps/${app.slug}`);
                    }}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-charcoal"
                  >
                    <AppEmblem app={app} size="sm" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="truncate font-display text-sm font-semibold text-soft-white">
                          {app.name}
                        </span>
                        <span className="hidden rounded border border-subtle-border bg-obsidian px-1.5 py-0.5 text-[10px] font-medium text-muted-slate sm:inline">
                          {app.category}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-xs text-muted-slate">
                        {app.shortDescription}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-muted-slate" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-subtle-border bg-obsidian/70 px-4 py-2.5 text-xs text-muted-slate">
          <span>
            Press <kbd className="rounded border border-subtle-border bg-charcoal px-1.5 py-0.5 font-mono text-[10px]">Esc</kbd> to close
          </span>
          <button
            type="button"
            onClick={goToExplore}
            className="inline-flex items-center gap-1 font-medium text-cyan hover:underline"
          >
            Browse full catalogue
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
