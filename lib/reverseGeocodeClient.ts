// lib/reverseGeocodeClient.ts

export async function reverseGeocode(lat: number, lon: number) {
  const res = await fetch(`/api/reverse?lat=${lat}&lon=${lon}`);
  if (!res.ok) return null;
  return await res.json(); // expected to return { name, state, country, ... }
}
