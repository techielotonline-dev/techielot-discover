import { AppEntry } from '../types/app';
import { getAppMonogram } from '../utils/apps';
import { CategoryIcon } from './CategoryIcon';

interface AppEmblemProps {
  app: AppEntry;
  size?: 'sm' | 'md' | 'lg';
}

export function AppEmblem({ app, size = 'md' }: AppEmblemProps) {
  const monogram = getAppMonogram(app.name);
  const accent = app.accentColor || '#2563EB';

  if (app.icon) {
    const dim =
      size === 'lg' ? 'h-16 w-16 rounded-2xl' : size === 'sm' ? 'h-10 w-10 rounded-xl' : 'h-12 w-12 rounded-xl';
    return (
      <img
        src={app.icon}
        alt={`${app.name} official icon`}
        className={`${dim} border border-subtle-border bg-charcoal object-cover`}
        loading="lazy"
      />
    );
  }

  const sizes = {
    sm: { box: 'h-10 w-10 rounded-xl', text: 'text-xs', badge: 'h-4 w-4 -bottom-1 -right-1' },
    md: { box: 'h-12 w-12 rounded-xl', text: 'text-sm', badge: 'h-5 w-5 -bottom-1 -right-1' },
    lg: { box: 'h-16 w-16 rounded-2xl', text: 'text-lg', badge: 'h-6 w-6 -bottom-1.5 -right-1.5' },
  }[size];

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center border border-subtle-border bg-charcoal ${sizes.box}`}
      style={{
        backgroundImage: `radial-gradient(circle at 20% 20%, ${accent}26, transparent 70%)`,
      }}
      aria-hidden="true"
    >
      <span
        className={`font-display font-bold tracking-tight text-soft-white ${sizes.text}`}
      >
        {monogram}
      </span>
      <span
        className={`absolute flex items-center justify-center rounded-md border border-subtle-border bg-obsidian text-muted-slate ${sizes.badge}`}
        style={{ color: accent }}
      >
        <CategoryIcon slug={app.categorySlug} className={size === 'lg' ? 'h-3.5 w-3.5' : 'h-2.5 w-2.5'} />
      </span>
    </div>
  );
}
