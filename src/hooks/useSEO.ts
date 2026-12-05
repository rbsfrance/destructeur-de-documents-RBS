import { useEffect } from 'react';

interface SEOOptions {
  title: string;
  description: string;
  canonicalPath?: string;
}

const BASE_URL = 'https://destructeur-de-documents.fr';
const DEFAULT_TITLE = 'Destructeur-de-documents.fr — Tout pour la sécurité de vos données';
const DEFAULT_DESCRIPTION =
  "Destructeur-de-documents.fr — Destructeurs de documents, déchiqueteuses, démagnétiseurs et consommables pour particuliers et professionnels. Normes DIN P-1 à P-7, conformité RGPD.";

function ensureMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function ensureCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function useSEO({ title, description, canonicalPath }: SEOOptions) {
  useEffect(() => {
    const fullTitle = title.includes('Destructeur-de-documents.fr')
      ? title
      : `${title} | Destructeur-de-documents.fr`;
    document.title = fullTitle;

    ensureMetaTag('name', 'description', description);
    ensureMetaTag('property', 'og:title', fullTitle);
    ensureMetaTag('property', 'og:description', description);
    ensureMetaTag('property', 'og:type', 'website');
    ensureMetaTag('property', 'og:locale', 'fr_FR');
    ensureMetaTag('property', 'og:site_name', 'Destructeur-de-documents.fr');
    ensureMetaTag('name', 'twitter:title', fullTitle);
    ensureMetaTag('name', 'twitter:description', description);

    const canonical = `${BASE_URL}${canonicalPath ?? '/'}`;
    ensureCanonical(canonical);
    ensureMetaTag('property', 'og:url', canonical);
  }, [title, description, canonicalPath]);
}

export { BASE_URL, DEFAULT_TITLE, DEFAULT_DESCRIPTION };
