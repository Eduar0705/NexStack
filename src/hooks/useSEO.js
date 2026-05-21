import { useEffect } from 'react';

const SITE_URL = 'https://nexstack.pages.dev'; // ← cambia por tu dominio real

/**
 * Ajusta el SEO de cada página: <title>, meta description, canonical y
 * Open Graph. Útil en una SPA para que cada ruta tenga sus propios metadatos.
 * @param {{title:string, description:string, path?:string}} opts
 */
export default function useSEO({ title, description, path = '' }) {
  useEffect(() => {
    if (title) document.title = title;

    const set = (selector, attr, value) => {
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        const [, name] = selector.match(/\[(?:name|property)="(.+)"\]/) || [];
        if (selector.includes('property')) el.setAttribute('property', name);
        else el.setAttribute('name', name);
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    if (description) {
      set('meta[name="description"]', 'content', description);
      set('meta[property="og:description"]', 'content', description);
    }
    if (title) {
      set('meta[property="og:title"]', 'content', title);
    }

    // Canonical de la página actual.
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${SITE_URL}${path}`);
  }, [title, description, path]);
}
