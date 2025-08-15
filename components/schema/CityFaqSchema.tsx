// components/CityFaqSchema.tsx
'use client';

import React from 'react';

interface Props {
  city: string;
  country: string;
  temperature: string;
  forecastSummary: string;
  timezone: string;
}

export default function CityFaqSchema({ city, country, temperature, forecastSummary, timezone }: Props) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": `What is the temperature in ${city}, ${country}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `The current temperature in ${city}, ${country} is ${temperature}.`
        }
      },
      {
        "@type": "Question",
        "name": `Weather report for ${city}, ${country}`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `${forecastSummary}. Stay informed with our live forecast and updates.`
        }
      },
      {
        "@type": "Question",
        "name": `What time is it in ${city}, ${country} right now?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `The local time in ${city}, ${country} is based on timezone ${timezone}.`
        }
      },
      {
        "@type": "Question",
        "name": `Weather forecast in ${city}`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `The forecast for today in ${city} includes: ${forecastSummary}.`
        }
      },
      {
        "@type": "Question",
        "name": `${city} weather prediction`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Stay updated with hourly and 7-day weather predictions for ${city}.`
        }
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
