export default function AboutPage() {
  return (
      <div className="mx-auto w-full max-w-4xl px-4 py-12 md:px-6 md:py-16">
        <header className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            About the Platform
          </h1>
        </header>

        <div className="space-y-8 text-muted-foreground text-lg leading-relaxed">
          <p>
            <strong>MiniCraft.gg</strong> was created by fans of <strong>Warcraft 3</strong> and <strong>Starcraft 2</strong> custom games — unforgettable mods like <strong>Warlock</strong>, <strong>Footmen Frenzy</strong>, and <strong>Tower Defense</strong>.
          </p>

          <p>
            Our goal is simple: make it easy for anyone to play and share high-quality multiplayer games without needing a powerful PC or complex setup.
          </p>

          <p>
            With <strong>MiniCraft</strong>, you can:
          </p>

          <ul className="list-disc pl-6 space-y-2">
            <li>🎮 Play instantly in your browser</li>
            <li>📦 Discover iconic mods and new creations</li>
            <li>🔗 Share a game with friends via a simple link</li>
          </ul>

          <p>
            Whether you're on a break or just feeling nostalgic, open a tab, invite your friends, and play. No downloads. No hassle.
          </p>

          <p>
            Welcome to <strong>MiniCraft.gg</strong> — where custom games live on.
          </p>
        </div>
      </div>
  );
}
