'use client';

import Link from 'next/link';

export default function HomeContent() {
    return (
        <main className="min-h-screen bg-black text-white flex flex-col">
            {/* Hero Section */}
            <section className="flex flex-col md:flex-row items-center justify-between gap-10 p-8 md:p-16 bg-gradient-to-br from-gray-900 to-black">
                <div className="flex-1">
                    <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
                        🎮 Welcome to MiniCraft
                    </h1>
                    <p className="text-lg md:text-xl text-gray-300 mb-6">
                        A cross-platform multiplayer playground where creators and players meet.
                        Build games. Play games. All in your browser or mobile.
                    </p>
                    <div className="flex gap-4">
                        <Link
                            href="/games"
                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg text-lg font-semibold transition"
                        >
                            Explore Games
                        </Link>
                    </div>
                </div>

                {/* Unity Game Selector Embed */}
                <div className="flex-1 w-full aspect-video border border-gray-700 rounded-lg overflow-hidden shadow-lg">
                    <iframe
                        src="https://cdn.minicraft.gg/build/index.html"
                        title="MiniCraft Game Selector"
                        className="w-full h-full"
                        allowFullScreen
                    />
                </div>
            </section>

            {/* Features Section */}
            <section className="p-8 md:p-16 bg-gray-900 text-white grid md:grid-cols-3 gap-10 text-center">
                <div>
                    <h2 className="text-2xl font-bold mb-2">📦 Upload Unity Games</h2>
                    <p className="text-gray-400">
                        Submit your multiplayer games built with Unity as AssetBundles.
                    </p>
                </div>
                <div>
                    <h2 className="text-2xl font-bold mb-2">🧑‍🤝‍🧑 Play with Friends</h2>
                    <p className="text-gray-400">
                        Host and join games with up to 8 players across web and mobile.
                    </p>
                </div>
                <div>
                    <h2 className="text-2xl font-bold mb-2">🌍 One Platform</h2>
                    <p className="text-gray-400">
                        Everything runs from your browser — no installs, no friction.
                    </p>
                </div>
            </section>
        </main>
    );
}
