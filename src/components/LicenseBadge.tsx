import { ShieldCheck } from 'lucide-react';
import { LicenseType } from '../types/app';

export function LicenseBadge({
  licenseType,
  compact = false,
}: {
  licenseType: LicenseType;
  compact?: boolean;
}) {
  const styles: Record<LicenseType, string> = {
    'Free and Open Source': 'border-cyan/25 bg-cyan/10 text-cyan',
    Freemium: 'border-spark-purple/30 bg-spark-purple/10 text-[#a5b4fc]',
    Freeware: 'border-electric-blue/30 bg-electric-blue/10 text-[#93c5fd]',
    Paid: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
    'Unknown / Unverified': 'border-subtle-border bg-charcoal text-muted-slate',
  };

  const label =
    compact && licenseType === 'Free and Open Source'
      ? 'Open Source'
      : compact && licenseType === 'Unknown / Unverified'
        ? 'Unverified'
        : licenseType;

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap ${styles[licenseType]}`}
    >
      {licenseType === 'Free and Open Source' && <ShieldCheck className="h-3 w-3" aria-hidden="true" />}
      {label}
    </span>
  );
}
