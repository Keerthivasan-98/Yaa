import {useEffect} from 'react';
import {COMPANY} from '../data/company';

interface BreadcrumbEntry {
  name: string;
  path: string;
}

interface SEOHeadProps {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  breadcrumbs?: BreadcrumbEntry[];
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SEOHead({title, description, path, type = 'website', breadcrumbs, jsonLd}: SEOHeadProps) {
  useEffect(() => {
    const origin = window.location.origin;
    const canonicalUrl = `${origin}${path === '/' ? '/' : path}`;

    document.title = title;
    setMetaTag('name', 'description', description);
    setMetaTag('property', 'og:type', type);
    setMetaTag('property', 'og:site_name', COMPANY.name);
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);

    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    // Optional Google Search Console verification tag if configured
    const gsc = import.meta.env.VITE_GSC_VERIFICATION;
    if (gsc && typeof gsc === 'string' && gsc.trim().length > 0) {
      setMetaTag('name', 'google-site-verification', gsc.trim());
    }

    // Build structured data graph
    const graph: Array<Record<string, unknown>> = [
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: COMPANY.name,
        url: origin,
        foundingDate: String(COMPANY.established),
        email: COMPANY.email.info,
        telephone: COMPANY.phones.india,
        address: {
          '@type': 'PostalAddress',
          streetAddress: '3rd Floor, Kendy Plaza, TVS Street, V. Nagar, Rasipuram',
          addressLocality: 'Namakkal',
          addressRegion: 'Tamil Nadu',
          postalCode: '637408',
          addressCountry: 'IN',
        },
        areaServed: ['IN', 'SG', 'CA'],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: COMPANY.name,
        url: origin,
      },
    ];

    if (breadcrumbs && breadcrumbs.length > 0) {
      graph.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: crumb.name,
          item: `${origin}${crumb.path}`,
        })),
      });
    }

    if (jsonLd) {
      if (Array.isArray(jsonLd)) {
        graph.push(...jsonLd);
      } else {
        graph.push(jsonLd);
      }
    }

    const scriptId = 'yaa-structured-data';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(graph);
  }, [title, description, path, type, breadcrumbs, jsonLd]);

  return null;
}
