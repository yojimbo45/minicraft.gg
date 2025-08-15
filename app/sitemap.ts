import { type MetadataRoute } from 'next';
import { supabaseAdmin } from '@/lib/supabase/admin';

export default async function generateSitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://weatheo.com';
  const now = new Date().toISOString();

  // Step 1: Fetch French cities with city_slug and region_slug
  const { data: frenchCities, error: frError } = await supabaseAdmin
    .from('fr')
    .select('city_slug, region_slug');

  // Step 2: Fetch international cities with city_slug, region_slug, and iso2
  const { data: worldCities, error: wwError } = await supabaseAdmin
    .from('worldwide_cities')
    .select('city_slug, region_slug, iso2')
    .gt('population', 100000);

  if (frError || wwError || !frenchCities || !worldCities) {
    console.error('❌ Supabase error in sitemap:', frError || wwError);
    return [];
  }

  const weekdays = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
  const cityRoutes: MetadataRoute.Sitemap = [];

  // Step 3: French cities → /fr/[region_slug]/[city_slug]
  for (const city of frenchCities) {
    const citySlug = city.city_slug;
    const regionSlug = city.region_slug;
    if (!citySlug || !regionSlug) continue;

    cityRoutes.push(
      { url: `${baseUrl}/fr/${regionSlug}/${citySlug}`, lastModified: now },
      { url: `${baseUrl}/fr/${regionSlug}/${citySlug}/aqi`, lastModified: now },
      { url: `${baseUrl}/fr/${regionSlug}/${citySlug}/hourly-forecast`, lastModified: now },
      { url: `${baseUrl}/fr/${regionSlug}/${citySlug}/moon`, lastModified: now },
      ...weekdays.flatMap((day) => [
        {
          url: `${baseUrl}/fr/${regionSlug}/${citySlug}/weather-forecast-${day}`,
          lastModified: now,
        },
        {
          url: `${baseUrl}/fr/${regionSlug}/${citySlug}/weather-forecast-next-${day}`,
          lastModified: now,
        },
      ])
    );
  }

  // Step 4: International cities → /[country]/[region_slug]/[city_slug]
  for (const city of worldCities) {
    const citySlug = city.city_slug;
    const regionSlug = city.region_slug;
    const country = city.iso2?.toLowerCase();
    if (!citySlug || !regionSlug || !country) continue;

    cityRoutes.push(
      { url: `${baseUrl}/${country}/${regionSlug}/${citySlug}`, lastModified: now },
      { url: `${baseUrl}/${country}/${regionSlug}/${citySlug}/aqi`, lastModified: now },
      { url: `${baseUrl}/${country}/${regionSlug}/${citySlug}/hourly-forecast`, lastModified: now },
      { url: `${baseUrl}/${country}/${regionSlug}/${citySlug}/moon`, lastModified: now },
      ...weekdays.flatMap((day) => [
        {
          url: `${baseUrl}/${country}/${regionSlug}/${citySlug}/weather-forecast-${day}`,
          lastModified: now,
        },
        {
          url: `${baseUrl}/${country}/${regionSlug}/${citySlug}/weather-forecast-next-${day}`,
          lastModified: now,
        },
      ])
    );
  }

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now },
    { url: `${baseUrl}/about`, lastModified: now },
  ];

  return [...staticRoutes, ...cityRoutes];
}
