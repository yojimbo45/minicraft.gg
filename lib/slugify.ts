// ────────────────────────────────────────────────────────────────
// File: src/lib/slugify.ts
// One canonical helper => the same rules everywhere in the app.
// Produces EXACTLY the format stored in the “slug” column in both tables
// (lower‑case, ASCII, words separated by a single “‑”, no leading/trailing dash).
// ────────────────────────────────────────────────────────────────
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')                     // strip accents
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')         // keep letters, numbers, spaces, dashes
    .trim()
    .replace(/\s+/g, '-')                 // spaces → dash
    .replace(/-+/g, '-')                  // collapse multiple dashes
    .replace(/^-+|-+$/g, '');             // trim starting / ending dash
}
