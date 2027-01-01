import { ArrowLeft } from 'lucide-react';
import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AppCard } from '../components/AppCard';
import { CategoryIcon } from '../components/CategoryIcon';
import { CATEGORIES, getCategoryBySlug } from '../data/categories';
import { getAppsForCategory } from '../utils/apps';
import { usePageSeo } from '../utils/seo';
import { NotFoundPage } from './NotFoundPage';

export function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const category = slug ? getCategoryBySlug(slug) : undefined;

  const apps = useMemo(() => (category ? getAppsForCategory(category) : []), [category]);

  usePageSeo({
    title: category ? category.name : 'Category Not Found',
    description: category
      ? category.description
      : 'The requested category does not exist on Techielot Discover.',
    path: category ? `/categories/${category.slug}` : '/apps',
  });

  if (!category) {
    return <NotFoundPage />;
  }

  return (
    <div className="editorial-container py-12 sm:py-16">
      <Link
        to="/apps"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-slate transition-colors hover:text-cyan"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        All discoveries
      </Link>

      <div className="mt-6 flex flex-col gap-6 border-b border-subtle-border pb-8 md:flex-row md:items-end md:justify-between">
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan/25 bg-cyan/10 text-cyan">
            <CategoryIcon slug={category.slug} className="h-6 w-6" />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan">Category</p>
            <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-soft-white sm:text-4xl">
              {category.name}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-slate sm:text-base">
              {category.description}
            </p>
          </div>
        </div>
        <span className="shrink-0 rounded-full border border-subtle-border bg-graphite px-3.5 py-1.5 text-xs font-semibold text-soft-white">
          {apps.length} {apps.length === 1 ? 'application' : 'applications'}
        </span>
      </div>

      {/* Category Switcher */}
      <div className="mt-6 flex gap-2 overflow-x-auto pb-2" aria-label="Switch category">
        {CATEGORIES.map((item) => {
          const isCurrent = item.slug === category.slug;
          return (
            <Link
              key={item.slug}
              to={`/categories/${item.slug}`}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                isCurrent
                  ? 'border-cyan/45 bg-cyan/10 text-cyan'
                  : 'border-subtle-border bg-graphite text-muted-slate hover:border-[#364761] hover:text-soft-white'
              }`}
            >
              {item.shortName}
            </Link>
          );
        })}
      </div>

      {apps.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-subtle-border bg-graphite px-6 py-16 text-center">
          <p className="font-display text-lg font-bold text-soft-white">No apps in this category yet</p>
          <p className="mt-2 text-sm text-muted-slate">
            Check back soon or browse the complete catalogue.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {apps.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      )}
    </div>
  );
}
