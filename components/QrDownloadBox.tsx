'use client';

import Script from 'next/script';
import JsonLdOrganization from '@/components/schema/JsonLdOrganization';
import { GA_MEASUREMENT_ID } from '@/lib/gtag';

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <>
            {/* Google Analytics */}
            <Script
                src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
                strategy="afterInteractive"
            />
            <Script id="gtag-init" strategy="afterInteractive">
                {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}');
        `}
            </Script>

            {/* Google AdSense Auto Ads */}
            <Script
                async
                src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7137452893412571"
                crossOrigin="anonymous"
                strategy="afterInteractive"
            />

            {/* Structured Data */}
            <JsonLdOrganization />

            {children}
        </>
    );
}
