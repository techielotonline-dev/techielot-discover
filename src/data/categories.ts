import { CategoryDefinition } from '../types/app';

export const CATEGORIES: CategoryDefinition[] = [
  {
    slug: 'windows',
    name: 'Windows Apps',
    shortName: 'Windows',
    description: 'Native desktop tools, file utilities, audio mixers and power-user software for Windows.',
    accent: 'blue',
    filterMode: 'platform',
    platformMatch: 'Windows',
  },
  {
    slug: 'android',
    name: 'Android Apps',
    shortName: 'Android',
    description: 'Privacy-respecting scanners, podcast players, music clients and phone companions.',
    accent: 'cyan',
    filterMode: 'platform',
    platformMatch: 'Android',
  },
  {
    slug: 'gaming',
    name: 'Gaming',
    shortName: 'Gaming',
    description: 'Low-latency game streaming hosts, virtual controllers and tools built for play.',
    accent: 'purple',
    filterMode: 'category',
  },
  {
    slug: 'productivity',
    name: 'Productivity',
    shortName: 'Productivity',
    description: 'Text expanders, offline PDF studios, grammar checkers and cross-device workflows.',
    accent: 'blue',
    filterMode: 'category',
  },
  {
    slug: 'privacy-security',
    name: 'Privacy and Security',
    shortName: 'Privacy & Security',
    description: 'Zero-knowledge password managers and local-first tools that keep data yours.',
    accent: 'cyan',
    filterMode: 'category',
  },
  {
    slug: 'media-entertainment',
    name: 'Media and Entertainment',
    shortName: 'Media',
    description: 'Music streaming clients, open-source podcast managers and audio routing utilities.',
    accent: 'purple',
    filterMode: 'category',
  },
  {
    slug: 'internet-browsers',
    name: 'Internet and Browsers',
    shortName: 'Internet',
    description: 'Focused web browsers and fast multi-connection download managers.',
    accent: 'blue',
    filterMode: 'category',
  },
  {
    slug: 'utilities',
    name: 'Utilities',
    shortName: 'Utilities',
    description: 'Fast disk analyzers, file explorers, archivers, device mirroring and local transfers.',
    accent: 'cyan',
    filterMode: 'category',
  },
  {
    slug: 'developer-tools',
    name: 'Developer Tools',
    shortName: 'Developer',
    description: 'Open-source operating systems, ADB bridges and technical desktop utilities.',
    accent: 'purple',
    filterMode: 'category',
  },
];

export function getCategoryBySlug(slug: string): CategoryDefinition | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
