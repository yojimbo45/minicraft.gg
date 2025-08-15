import type { Metadata } from 'next';
import HomeContent from '@/components/HomeContent';

export const metadata: Metadata = {
    title: 'MiniCraft – Cross-Platform Multiplayer Game Hub',
    description:
        'MiniCraft is a community-driven platform where you can create, upload, and play Unity multiplayer games across web and mobile.',
    alternates: { canonical: 'https://minicraft.gg/' },
};

export default function Home() {
    return (
        <main>
            <HomeContent />
        </main>
    );
}
