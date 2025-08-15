'use client';

import React from 'react';

interface QA {
  q: string;
  a: string;
}

interface FaqAccordionProps {
  title?: string;
  faqs: QA[];
}

export default function FaqAccordion({ title = 'Frequently Asked Questions', faqs }: FaqAccordionProps) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-bold mb-4">{title}</h2>
      {faqs.map(({ q, a }, i) => (
        <details
          key={i}
          open
          className="border rounded-lg p-4 mb-2 bg-white shadow-sm"
        >
          <summary className="cursor-pointer font-medium text-base">{q}</summary>
          <p className="mt-2 text-gray-600">{a}</p>
        </details>
      ))}
    </section>
  );
}
