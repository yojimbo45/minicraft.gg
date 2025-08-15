import { getGeolocationFromHeaders } from '@/lib/getGeolocationFromHeaders';
import dynamic from 'next/dynamic';

const JsonLdBreadcrumb = dynamic(() => import('@/components/schema/JsonLdBreadcrumb'), {
    ssr: false,
}) as React.ComponentType<{ items: string[] }>;

export const metadata = {
    title: 'Weatheo – Local Weather Radar, Daily Forecast & Reports',
    description:
        'Weatheo provides accurate local weather forecasts, real-time radar, and severe weather alerts for cities worldwide. Stay updated on temperature, humidity, wind, and storm coverage.',
};

export default async function Home() {
    const geo = await getGeolocationFromHeaders();

    if (!geo) {
        return (
            <main className="min-h-screen flex items-center justify-center bg-gray-100 p-6 text-center text-gray-600">
                <div>
                    <h1 className="text-xl font-semibold mb-2">Localisation non détectée</h1>
                    <p>Veuillez activer la localisation ou rechercher une ville pour voir la météo.</p>
                </div>
            </main>
        );
    }

    const breadcrumb = ['Monde', geo.country, geo.region, geo.city];

    return (
        <main className="min-h-screen bg-gray-100 p-6">
            {/* Inject JSON-LD breadcrumb */}
            <JsonLdBreadcrumb items={breadcrumb} />

            <h1 className="text-2xl font-bold mb-4">
                Météo pour {geo.city}, {geo.region}, {geo.country}
            </h1>

            {/* You can add fallback content or additional widgets here */}
            <p className="text-gray-700">
                Les données météo pour {geo.city} seront bientôt disponibles.
            </p>
        </main>
    );
}
