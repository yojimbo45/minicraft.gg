// lib/utils/slug.ts
export function cityToSlug(city: string): string {
  return city
    .toLowerCase()
    .normalize('NFD')                      // remove accents
    .replace(/[\u0300-\u036f]/g, '')      // remove diacritics
    .replace(/[^a-z0-9 ]/g, '')           // remove special chars
    .trim()
    .replace(/\s+/g, '-');
}

export function slugToCity(slug: string): string {
  return slug
    .replace(/-/g, ' ')                   // turn dashes into spaces
    .replace(/\b\w/g, (l) => l.toUpperCase()); // capitalize words
}
