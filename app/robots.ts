import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/private/', '/premium/succes', '/api/'],
    },
    sitemap: 'https://www.meneerwit.com/sitemap.xml',
  };
}
