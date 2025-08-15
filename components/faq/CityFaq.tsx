'use client';

import React from 'react';
import CityFaqSchema from '../schema/CityFaqSchema';

interface Props {
  city: string;
  country: string;
  temperature: string;
  forecastSummary: string;
  timezone: string;
}

export default function CityFaq(props: Props) {
  const { city, country, temperature, forecastSummary, timezone } = props;

  const questions = [
    {
      q: `What is the temperature in ${city}, ${country}?`,
      a: `The current temperature in ${city}, ${country} is ${temperature}.`,
    },
    {
      q: `Weather report for ${city}, ${country}`,
      a: `${forecastSummary}. Stay informed with our live forecast and updates.`,
    },
    {
      q: `What time is it in ${city}, ${country} right now?`,
      a: `The local time in ${city}, ${country} is based on timezone ${timezone}.`,
    },
    {
      q: `Weather forecast in ${city}`,
      a: `The forecast for today in ${city} includes: ${forecastSummary}.`,
    },
    {
      q: `${city} weather prediction`,
      a: `Stay updated with hourly and 7-day weather predictions for ${city}.`,
    },
  ];

  return (
    <section className="mt-10">
      {/* ✅ Inject FAQ schema */}
      <CityFaqSchema {...props} />

      <h2 className="text-xl font-bold mb-4">Frequently Asked Questions</h2>

      {questions.map(({ q, a }, i) => (
        <details
          key={i}
          open // ✅ Keeps the accordion expanded by default
          className="border rounded-lg p-4 mb-2 bg-white shadow-sm"
        >
          <summary className="cursor-pointer font-medium text-base">{q}</summary>
          <p className="mt-2 text-gray-600">{a}</p>
        </details>
      ))}
    </section>
  );
}
