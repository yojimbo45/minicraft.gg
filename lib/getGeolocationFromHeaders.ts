import { headers } from 'next/headers';

/**
 * Decodes a Cloudflare header that was misinterpreted as Latin-1 but is actually UTF-8.
 * Fixes issues like "Ãle-de-France" instead of "Île-de-France".
 */
function decodeCloudflareHeader(str: string | null): string {
  if (!str) return '';
  try {
    const bytes = new Uint8Array([...str].map(c => c.charCodeAt(0)));
    return new TextDecoder('utf-8').decode(bytes);
  } catch {
    return str;
  }
}

export async function getGeolocationFromHeaders() {
  const h = await headers();

  const city    = decodeCloudflareHeader(h.get('cf-ipcity'));
  const region  = decodeCloudflareHeader(h.get('cf-region'));
  const country = decodeCloudflareHeader(h.get('cf-ipcountry'));
  const latStr  = h.get('cf-iplatitude') ?? '';
  const lonStr  = h.get('cf-iplongitude') ?? '';

  const lat = parseFloat(latStr);
  const lon = parseFloat(lonStr);

  const isValid =
    city.length > 0 &&
    region.length > 0 &&
    country.length > 0 &&
    !Number.isNaN(lat) &&
    !Number.isNaN(lon);

  return isValid ? { city, region, country, lat, lon } : null;
}
