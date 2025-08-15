// app/page.tsx
import Link from "next/link";

export default function GamesPage() {
    const games = ["Hungry Felhounds", "Sheep tag", "Warlock", "Tower Defense"];

    const slugify = (name: string) =>
        name.toLowerCase().replace(/\s+/g, "-");

    return (
        <main className="min-h-screen bg-gray-50 py-12">
            <div className="mx-auto max-w-3xl px-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {games.map((name) => (
                        <Link
                            key={name}
                            href={`/play/${slugify(name)}`}
                            className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                        >
                            <h3 className="text-lg font-semibold text-gray-900">{name}</h3>
                        </Link>
                    ))}
                </div>
            </div>
        </main>
    );
}
