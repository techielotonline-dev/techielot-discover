export type LicenseType =
  | 'Free and Open Source'
  | 'Freeware'
  | 'Freemium'
  | 'Paid'
  | 'Unknown / Unverified';

export type LinkVerificationStatus = 'verified' | 'unverified';

export type Platform =
  | 'Windows'
  | 'macOS'
  | 'Linux'
  | 'Android'
  | 'iOS'
  | 'Web'
  | 'Fire OS';

export type AppCategorySlug =
  | 'windows'
  | 'android'
  | 'gaming'
  | 'productivity'
  | 'privacy-security'
  | 'media-entertainment'
  | 'internet-browsers'
  | 'utilities'
  | 'developer-tools';

export interface CategoryDefinition {
  slug: AppCategorySlug;
  name: string;
  shortName: string;
  description: string;
  accent: 'blue' | 'cyan' | 'purple';
  filterMode: 'category' | 'platform';
  platformMatch?: Platform;
}

export interface AppEntry {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  developer: string;
  category: string;
  categorySlug: Exclude<AppCategorySlug, 'windows' | 'android'>;
  platforms: Platform[];
  licenseType: LicenseType;
  licenseDetail: string;
  isOpenSource: boolean | null;
  officialWebsite: string;
  downloadUrl: string;
  downloadLabel?: 'Download Official Version' | 'Visit Official Website' | 'View GitHub Repository';
  repositoryUrl: string;
  linkStatus: LinkVerificationStatus;
  icon: string;
  accentColor: string;
  screenshots: string[];
  features: string[];
  installNote: string;
  securityNote?: string;
  tags: string[];
  featured: boolean;
  published: boolean;
  dateAdded: string;
  instagramUrl: string;
  youtubeUrl: string;
}
