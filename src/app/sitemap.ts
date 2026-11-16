import type { MetadataRoute } from 'next';
import { origin } from '@/lib/seo';
import { products } from '@/lib/catalog';
import { infoPages } from '@/lib/content';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '/',
    '/boutique/',
    ...products.map((p) => `/produit/${p.slug}/`),
    ...Object.keys(infoPages).map((slug) => `/${slug}/`),
    '/faq/',
    '/contact/',
    '/conseils-voyage/',
  ].map((path) => ({
    url: `${origin}${path}`,
    changeFrequency: 'monthly' as const,
    priority: path === '/' ? 1 : path === '/boutique/' ? 0.9 : 0.6,
  }));
}
