import { createServerClient } from '@supabase/ssr';
import { CityFR, WorldwideCity } from '@/types';
import { slugify } from './slugify';

const createReadonlyClient = () =>
  createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => [],
        setAll: () => {},
      },
    }
  );

// 🔍 Normalize for slug matching
const normalizeSlug = (value: string) =>
  value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

/* ------------------------------------------------------------------ */
/*                           Types for static generation              */
/* ------------------------------------------------------------------ */
export type CityStaticParam = {
  region_slug: string;
  city_slug: string;
};

export type WorldwideCityStaticParam = {
  region_slug: string;
  city_slug: string;
  iso2: string;
};

/* ------------------------------------------------------------------ */
/*                         Get French City                            */
/* ------------------------------------------------------------------ */
export async function getCityBySlug(slug: string): Promise<CityFR | null> {
  const supabase = createReadonlyClient();
  const normalizedSlug = normalizeSlug(decodeURIComponent(slug));

  const { data, error } = await supabase
    .from('fr')
    .select('*')
    .eq('city_slug', normalizedSlug);

  if (error) {
    console.error('[getCityBySlug] Supabase error:', error.message);
    return null;
  }

  if (!data?.length) {
    console.error(`[getCityBySlug] No result found for slug: "${normalizedSlug}"`);
    return null;
  }

  if (data.length > 1) {
    console.warn(`[getCityBySlug] Multiple results found for slug: "${normalizedSlug}". Using first.`);
  }

  return data[0];
}

/* ------------------------------------------------------------------ */
/*                   Get Worldwide City by Slug                       */
/* ------------------------------------------------------------------ */
export async function getCityBySlugWorldwide(
  slug: string,
  iso2: string
): Promise<WorldwideCity | null> {
  const supabase = createReadonlyClient();
  const lowerIso = iso2.toLowerCase().trim();
  const upperIso = lowerIso.toUpperCase();
  const normalizedSlug = normalizeSlug(decodeURIComponent(slug));

  // 1. Try matching by ISO2
  let { data, error } = await supabase
    .from('worldwide_cities')
    .select('*')
    .eq('city_slug', normalizedSlug)
    .eq('iso2', upperIso);

  // 2. Fallback to country name if needed
  if (!data?.length) {
    const capitalizedCountry =
      upperIso.charAt(0).toUpperCase() + upperIso.slice(1).toLowerCase();

    console.warn(
      `[getCityBySlugWorldwide] No match with iso2="${upperIso}". Retrying with country="${capitalizedCountry}"`
    );

    const retry = await supabase
      .from('worldwide_cities')
      .select('*')
      .eq('city_slug', normalizedSlug)
      .eq('country', capitalizedCountry);

    data = retry.data;
    error = retry.error;
  }

  if (error) {
    console.error('[getCityBySlugWorldwide] Supabase error:', error.message);
    return null;
  }

  if (!data?.length) {
    console.error(`[getCityBySlugWorldwide] No match for slug="${normalizedSlug}"`);
    return null;
  }

  if (data.length > 1) {
    console.warn(`[getCityBySlugWorldwide] Multiple matches for city "${normalizedSlug}". Using first.`);
  }

  return data[0];
}

/* ------------------------------------------------------------------ */
/*                    Get All Big French Cities                       */
/* ------------------------------------------------------------------ */
export async function getAllBigCities(): Promise<CityStaticParam[]> {
  const supabase = createReadonlyClient();

  const { data, error } = await supabase
    .from('fr')
    .select('region_slug, city_slug')
    .gt('population', 100000);

  if (error) {
    console.error('[getAllBigCities] Supabase error:', error.message);
    return [];
  }

  return data || [];
}

/* ------------------------------------------------------------------ */
/*                Get All Big Worldwide Cities                        */
/* ------------------------------------------------------------------ */
export async function getAllBigCitiesWorldwide(): Promise<WorldwideCityStaticParam[]> {
  const supabase = createReadonlyClient();

  const { data, error } = await supabase
    .from('worldwide_cities')
    .select('region_slug, city_slug, iso2')
    .gt('population', 100000);

  if (error) {
    console.error('[getAllBigCitiesWorldwide] Supabase error:', error.message);
    return [];
  }

  return data || [];
}
