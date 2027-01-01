export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <img
        src="/images/techielot-logo.png"
        alt="Techielot logo"
        width={36}
        height={36}
        className="h-9 w-9 shrink-0 rounded-full object-cover ring-1 ring-subtle-border transition-all group-hover:ring-cyan/60"
      />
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
