import { usePageSeo } from '../utils/seo';

export function PrivacyPage() {
  usePageSeo({
    title: 'Privacy Policy',
    description: 'Privacy information for Techielot Discover — built with no tracking scripts, no accounts and zero unnecessary data collection.',
    path: '/privacy',
  });

  return (
    <div className="editorial-container py-14 sm:py-20">
      <div className="max-w-3xl space-y-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan">Legal</p>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-soft-white sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-muted-slate">Last updated: January 1, 2027</p>
        </div>

        <section className="space-y-3 rounded-2xl border border-subtle-border bg-graphite p-6 sm:p-8">
          <h2 className="font-display text-lg font-bold text-soft-white">1. Data we collect</h2>
          <p className="text-sm leading-relaxed text-muted-slate">
            Techielot Discover is a static software directory. It does not require user accounts, does not collect personal information, does not use advertising cookies, and does not run third-party behavioral tracking scripts.
          </p>
        </section>

        <section className="space-y-3 rounded-2xl border border-subtle-border bg-graphite p-6 sm:p-8">
          <h2 className="font-display text-lg font-bold text-soft-white">2. Hosting &amp; infrastructure</h2>
          <p className="text-sm leading-relaxed text-muted-slate">
            This website is hosted on Cloudflare Pages. Like all web hosts, Cloudflare may process standard technical network logs (such as IP address, browser type, and requested URL) to deliver pages securely, prevent abuse, and provide HTTPS encryption.
          </p>
        </section>

        <section className="space-y-3 rounded-2xl border border-subtle-border bg-graphite p-6 sm:p-8">
          <h2 className="font-display text-lg font-bold text-soft-white">3. External websites &amp; downloads</h2>
          <p className="text-sm leading-relaxed text-muted-slate">
            Listing pages link directly to third-party developer websites, GitHub repositories, and official app stores. Once you leave Techielot Discover, those external destinations operate under their own privacy policies and terms. We recommend reviewing each project&apos;s official page before installing software.
          </p>
        </section>

        <section className="space-y-3 rounded-2xl border border-subtle-border bg-graphite p-6 sm:p-8">
          <h2 className="font-display text-lg font-bold text-soft-white">4. Fonts &amp; search</h2>
          <p className="text-sm leading-relaxed text-muted-slate">
            Search and filtering happen entirely inside your browser against our static catalogue JSON file. Search queries are never sent to a server. Display typography is loaded via Google Fonts; standard font requests follow Google&apos;s published privacy terms.
          </p>
        </section>
      </div>
    </div>
  );
}
