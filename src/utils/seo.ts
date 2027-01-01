import { useEffect } from 'react';
import { SITE_CONFIG } from '../data/site';

interface SeoOptions {
  title: string;
  description: string;
  path?: string;
  type?: 'website' | 'article';
  jsonLd?: Record<string, unknown> | null;
}

function setMetaTag(selector: string, attribute: 'content' | 'href', value: string, create?: () => HTMLElement) {
  let el = document.head.querySelector(selector) as HTMLElement | null;
  if (!el && create) {
    el = create();
    document.head.appendChild(el);
  }
  if (el) {
    el.setAttribute(attribute, value);
  }
}

export function usePageSeo({ title, description, path = '/', type = 'website', jsonLd = null }: SeoOptions) {
  useEffect(() => {
    const fullTitle = title.includes(SITE_CONFIG.name) ? title : `${title} — ${SITE_CONFIG.name}`;
    const canonicalUrl = `${SITE_CONFIG.siteUrl}${path.startsWith('/') ? path : `/${path}`}`;

    document.title = fullTitle;

    setMetaTag('meta[name="description"]', 'content', description, () => {
      const m = document.createElement('meta');
      m.setAttribute('name', 'description');
      return m;
    });

    setMetaTag('link[rel="canonical"]', 'href', canonicalUrl, () => {
      const l = document.createElement('link');
      l.setAttribute('rel', 'canonical');
      return l;
    });

    setMetaTag('meta[property="og:title"]', 'content', fullTitle, () => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:title');
      return m;
    });

    setMetaTag('meta[property="og:description"]', 'content', description, () => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:description');
      return m;
    });

    setMetaTag('meta[property="og:url"]', 'content', canonicalUrl, () => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:url');
      return m;
    });

    setMetaTag('meta[property="og:type"]', 'content', type, () => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:type');
      return m;
    });

    setMetaTag('meta[name="twitter:title"]', 'content', fullTitle, () => {
      const m = document.createElement('meta');
      m.setAttribute('name', 'twitter:title');
      return m;
    });

    setMetaTag('meta[name="twitter:description"]', 'content', description, () => {
      const m = document.createElement('meta');
      m.setAttribute('name', 'twitter:description');
      return m;
    });

    const scriptId = 'techielot-structured-data';
    const existingScript = document.getElementById(scriptId);
    if (jsonLd) {
      const script = existingScript || document.createElement('script');
      script.id = scriptId;
      script.setAttribute('type', 'application/ld+json');
      script.textContent = JSON.stringify(jsonLd);
      if (!existingScript) {
        document.head.appendChild(script);
      }
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [title, description, path, type, jsonLd]);
}
