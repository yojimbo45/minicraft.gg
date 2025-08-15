'use client';

import Script from 'next/script';

type Props = {
  city: string;
  region: string;
  country: string;
  lat: number;
  lon: number;
};

export default function JsonLdPlace({ city, region, country, lat, lon }: Props) {
  const safeLat = typeof lat === 'number' ? lat : parseFloat(String(lat));
  const safeLon = typeof lon === 'number' ? lon : parseFloat(String(lon));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Place",
    name: `${city}, ${region}, ${country}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: `${city}, ${country}`,
      addressRegion: region,
      postalCode: "",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: safeLat.toFixed(6),
      longitude: safeLon.toFixed(6),
      addressCountry: country,
      postalCode: "",
    }
  };

  return (
    <Script
      id="jsonld-place"
      type="application/ld+json"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
