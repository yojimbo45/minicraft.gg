import { Inter } from 'next/font/google';
import { cn } from '@/lib/utils';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import '../globals.css';
import '../styles.css';
import { headers } from 'next/headers';
import type { GeolocationData } from '@/types';

const fontHeading = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-heading'
});

const fontBody = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body'
});

export async function generateMetadata() {
  return {
    title: 'MiniCraft – Play & Create Multiplayer Games',
    description: 'Create, upload and play Unity-based multiplayer games across web and mobile.',
  };
}

export default async function RootLayout({
                                           children,
                                         }: {
  children: React.ReactNode;
}) {
  const headersList = await headers();

  const geolocationData: GeolocationData = {
    city: headersList.get('cf-ipcity') || 'Unknown City',
    country: headersList.get('cf-ipcountry') || 'Unknown Country',
    continent: headersList.get('cf-ipcontinent') || 'Unknown Continent',
    latitude: parseFloat(headersList.get('cf-iplatitude') || '0'),
    longitude: parseFloat(headersList.get('cf-iplongitude') || '0'),
    region: headersList.get('cf-region') || 'Unknown Region',
    regionCode: headersList.get('cf-region-code') || 'Unknown Region Code',
    metroCode: headersList.get('cf-metro-code') || 'Unknown Metro Code',
    postalCode: headersList.get('cf-postal-code') || 'Unknown Postal Code',
    timezone: headersList.get('cf-timezone') || 'Unknown Timezone',
  };

  return (
      <html lang="en">
      <body
          className={cn(
              'flex min-h-screen flex-col antialiased w-full overflow-x-hidden bg-black text-white',
              fontHeading.variable,
              fontBody.variable
          )}
      >
      <Header />
      <main className="flex-grow w-full">{children}</main>
      <Footer />
      </body>
      </html>
  );
}
