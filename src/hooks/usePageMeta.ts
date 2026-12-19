import { useEffect } from 'react';

interface PageMetaOptions {
  title: string;
  description: string;
  canonicalPath?: string;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.content = content;
}

/**
 * Route-level SEO metadata manager.
 * Canonical and og:url tags are emitted only when VITE_SITE_URL is configured.
 */
export function usePageMeta({ title, description, canonicalPath }: PageMetaOptions) {
  useEffect(() => {
    document.title = title;
    setMetaTag('name', 'description', description);

    // Open Graph & Twitter Card
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:type', 'website');
    setMetaTag('property', 'og:site_name', 'WOX Lubricants');
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);

    const siteUrl = (import.meta.env.VITE_SITE_URL as string | undefined)?.trim().replace(/\/+$/, '');
    const existingCanonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');

    if (siteUrl && canonicalPath) {
      const fullUrl = `${siteUrl}${canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`}`;
      let link = existingCanonical;
      if (!link) {
        link = document.createElement('link');
        link.rel = 'canonical';
        document.head.appendChild(link);
      }
      link.href = fullUrl;
      setMetaTag('property', 'og:url', fullUrl);
    } else if (existingCanonical) {
      existingCanonical.remove();
    }
  }, [title, description, canonicalPath]);
}
