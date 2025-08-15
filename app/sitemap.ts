import { type MetadataRoute } from 'next';

export default function generateSitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://weatheo.com';
  const now = new Date().toISOString();

  return [
    { url: `${baseUrl}/`, lastModified: now },
    { url: `${baseUrl}/game`, lastModified: now },
  ];
}
