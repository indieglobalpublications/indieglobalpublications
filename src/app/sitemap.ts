import { MetadataRoute } from 'next';
import { SERVICES_CATALOG } from '@/lib/servicesCatalog';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.indieglobalpublications.com';
  const lastModified = new Date();

  const routes = [
    '',
    '/services',
    ...SERVICES_CATALOG.map((s) => `/services/${s.slug}`),
    '/editorial',
    '/editorial/manuscript-critique',
    '/editorial/line-editing',
    '/editorial/copyediting',
    '/editorial/proofreading',
    '/design',
    '/design/cover-design',
    '/design/interior-formatting',
    '/distribution/global-distribution-hub',
    '/marketing',
    '/marketing/author-marketing',
    '/contact',
    '/faq',
    '/us',
    '/uk',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changefreq: 'monthly',
    priority: route === '' ? 1.0 : 0.8,
  }));
}
