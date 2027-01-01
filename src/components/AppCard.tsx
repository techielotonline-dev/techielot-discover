import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AppEntry } from '../types/app';
import { AppEmblem } from './AppEmblem';
import { LicenseBadge } from './LicenseBadge';

interface AppCardProps {
  app: AppEntry;
  className?: string;
}

export function AppCard({ app, className = '' }: AppCardProps) {
  return (
    <Link
      to={`/apps/${app.slug}`}
      className={`group flex h-full flex-col justify-between rounded-2xl border border-subtle-border bg-graphite p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#364761] hover:bg-charcoal ${className}`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3.5 min-w-0">
            <AppEmblem app={app} size="md" />
            <div className="min-w-0 pt-0.5">
              <h3 className="font-display text-[17px] font-bold leading-snug text-soft-white transition-colors group-hover:text-cyan truncate">
                {app.name}
              </h3>
              <p className="mt-0.5 text-xs font-medium text-muted-slate">{app.category}</p>
            </div>
          </div>
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-transparent text-muted-slate transition-all group-hover:border-subtle-border group-hover:bg-obsidian group-hover:text-soft-white"
            aria-hidden="true"
          >
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-muted-slate line-clamp-2">
          {app.shortDescription}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-subtle-border/60 pt-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {app.platforms.slice(0, 3).map((platform) => (
            <span
              key={platform}
              className="rounded-md border border-subtle-border/80 bg-obsidian/70 px-2 py-0.5 text-[11px] font-medium text-muted-slate"
            >
              {platform}
            </span>
          ))}
          {app.platforms.length > 3 && (
            <span className="rounded-md border border-subtle-border/80 bg-obsidian/70 px-1.5 py-0.5 text-[11px] font-medium text-muted-slate">
              +{app.platforms.length - 3}
            </span>
          )}
        </div>
        <LicenseBadge licenseType={app.licenseType} compact />
      </div>
    </Link>
  );
}
