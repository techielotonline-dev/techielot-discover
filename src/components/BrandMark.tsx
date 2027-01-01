export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-subtle-border bg-graphite transition-colors group-hover:border-cyan/50"
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
          <path d="M4 5.5H20V8.5H13.5V19H10.5V8.5H4V5.5Z" fill="#F8FAFC" />
          <circle cx="18" cy="17" r="2.2" fill="#22D3EE" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[15px] font-bold tracking-tight text-soft-white">
          Techielot
        </span>
        {!compact && (
          <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-slate">
            Discover
          </span>
        )}
      </span>
    </span>
  );
}
