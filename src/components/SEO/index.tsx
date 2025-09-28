import { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
  noIndex?: boolean;
}

export default function SEO({
  title = 'ORBiS Cores - Desarrollo de Software e IA | Soluciones Digitales Innovadoras',
  description = 'Transformamos desafíos complejos en soluciones elegantes con software personalizado, aplicaciones móviles y agentes de IA. +30 proyectos exitosos.',
  keywords = 'desarrollo software, aplicaciones móviles, inteligencia artificial, IA, desarrollo web, e-commerce, low code, no code, software a medida, bolivia, cochabamba',
  image = 'https://ORBiS.lat/src/assets/logo-white.png',
  url = 'https://ORBiS.lat/',
  type = 'website',
  noIndex = false,
}: SEOProps) {
  useEffect(() => {
    // Update title
    document.title = title;

    // Update meta tags
    updateMetaTag('name', 'description', description);
    updateMetaTag('name', 'keywords', keywords);
    updateMetaTag('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');

    // Update Open Graph tags
    updateMetaTag('property', 'og:title', title);
    updateMetaTag('property', 'og:description', description);
    updateMetaTag('property', 'og:image', image);
    updateMetaTag('property', 'og:url', url);
    updateMetaTag('property', 'og:type', type);

    // Update Twitter tags
    updateMetaTag('property', 'twitter:title', title);
    updateMetaTag('property', 'twitter:description', description);
    updateMetaTag('property', 'twitter:image', image);
    updateMetaTag('property', 'twitter:url', url);

    // Update canonical URL
    updateCanonicalUrl(url);
  }, [title, description, keywords, image, url, type, noIndex]);

  return null;
}

function updateMetaTag(attribute: string, name: string, content: string) {
  let element = document.querySelector(`meta[${attribute}="${name}"]`);

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, name);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
}

function updateCanonicalUrl(url: string) {
  let element = document.querySelector('link[rel="canonical"]');

  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'canonical');
    document.head.appendChild(element);
  }

  element.setAttribute('href', url);
}
