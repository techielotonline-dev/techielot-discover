import {
  Code2,
  FolderKanban,
  Gamepad2,
  Globe,
  Headphones,
  Monitor,
  ShieldCheck,
  Smartphone,
  Wrench,
} from 'lucide-react';
import { AppCategorySlug } from '../types/app';

export function CategoryIcon({
  slug,
  className = 'h-4 w-4',
}: {
  slug: AppCategorySlug | string;
  className?: string;
}) {
  switch (slug) {
    case 'windows':
      return <Monitor className={className} aria-hidden="true" />;
    case 'android':
      return <Smartphone className={className} aria-hidden="true" />;
    case 'gaming':
      return <Gamepad2 className={className} aria-hidden="true" />;
    case 'productivity':
      return <FolderKanban className={className} aria-hidden="true" />;
    case 'privacy-security':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'media-entertainment':
      return <Headphones className={className} aria-hidden="true" />;
    case 'internet-browsers':
      return <Globe className={className} aria-hidden="true" />;
    case 'developer-tools':
      return <Code2 className={className} aria-hidden="true" />;
    default:
      return <Wrench className={className} aria-hidden="true" />;
  }
}
