import type { Metadata } from "next";
import Link from "next/link";

const quickLinks = ["For You", "Charts", "New Releases", "Podcasts", "Punjabi", "Workout"];

const trendingSongs = [
  { title: "Night Runner", artist: "Aarav Kale", plays: "2.1M", time: "3:11" },
  { title: "Tere Baad", artist: "Meher Arora", plays: "1.7M", time: "2:56" },
  { title: "Neon Monsoon", artist: "Ritvik & Co.", plays: "980K", time: "3:45" },
  { title: "City Dreams", artist: "Kian Joseph", plays: "830K", time: "4:04" },
  { title: "Midnight Chai", artist: "The Local Tape", plays: "710K", time: "3:22" },
];

const madeForYou = [
  {
    title: "Daily Mix 01",
    subtitle: "Indie pop, lo-fi, and chill Hindi tracks.",
    gradient: "from-emerald-400 via-green-500 to-lime-600",
  },
  {
    title: "Late Night Drive",
    subtitle: "Smooth R&B and synthwave for long drives.",
    gradient: "from-violet-500 via-purple-600 to-indigo-700",
  },
  {
    title: "Gym Boost",
    subtitle: "High-energy EDM and hip-hop to keep momentum up.",
    gradient: "from-rose-500 via-pink-600 to-orange-600",
  },
  {
    title: "Monsoon Moods",
    subtitle: "Soulful acoustic songs for rainy evenings.",
    gradient: "from-cyan-500 via-blue-600 to-slate-700",
  },
];

export const metadata: Metadata = {
  title: "Pulse Music - Stream Songs",
  description: "Spotify-style music website homepage with playlists, charts, and trending songs.",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#090b10] text-white">
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <aside className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
            <div className="rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-700 p-5 text-black">
              <p className="text-xs font-semibold uppercase tracking-[0.2em]">Now Playing</p>
              <h2 className="mt-2 text-2xl font-bold">Doobey Nights</h2>
              <p className="mt-1 text-sm font-medium">Rhea Kapoor</p>
              <button className="mt-4 rounded-full bg-black px-4 py-2 text-sm font-semibold text-white transition hover:bg-neutral-800">
                Pause
              </button>
            </div>

            <div className="mt-6">
              <h3 className="mb-3 text-sm font-semibold text-white/70">Quick Access</h3>
              <div className="flex flex-wrap gap-2">
                {quickLinks.map((link) => (
                  <button
                    key={link}
                    className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-white/80 transition hover:border-emerald-400 hover:text-emerald-300"
                  >
                    {link}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <div className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-emerald-600/30 to-cyan-600/20 p-7">
              <p className="text-sm font-medium text-emerald-200">Premium sound. Zero ads.</p>
              <h1 className="mt-3 max-w-2xl text-4xl font-bold leading-tight sm:text-5xl">
                Build your vibe with millions of songs in one place.
              </h1>
              <p className="mt-4 max-w-2xl text-sm text-white/75 sm:text-base">
                Discover trending hits, create custom playlists, and stream without interruption—just like a modern music app.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/services"
                  className="rounded-full bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-emerald-300"
                >
                  Start Listening
                </Link>
                <Link
                  href="/about"
                  className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white/40"
                >
                  Explore Plans
                </Link>
              </div>
            </div>

            <section className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-semibold">Trending Today</h2>
                <Link href="/blog" className="text-sm font-medium text-emerald-300 hover:text-emerald-200">
                  View all
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] text-left">
                  <thead>
                    <tr className="border-b border-white/10 text-xs uppercase tracking-wide text-white/55">
                      <th className="pb-3 font-medium">Song</th>
                      <th className="pb-3 font-medium">Artist</th>
                      <th className="pb-3 font-medium">Plays</th>
                      <th className="pb-3 text-right font-medium">Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {trendingSongs.map((song) => (
                      <tr key={song.title} className="border-b border-white/5">
                        <td className="py-3 font-medium">{song.title}</td>
                        <td className="py-3 text-white/70">{song.artist}</td>
                        <td className="py-3 text-white/70">{song.plays}</td>
                        <td className="py-3 text-right text-white/60">{song.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="mb-4 text-xl font-semibold">Made For You</h2>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {madeForYou.map((item) => (
                  <article key={item.title} className={`rounded-2xl bg-gradient-to-br ${item.gradient} p-[1px]`}>
                    <div className="h-full rounded-2xl bg-black/80 p-5">
                      <p className="text-sm text-white/80">Playlist</p>
                      <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
                      <p className="mt-2 text-sm text-white/70">{item.subtitle}</p>
                      <button className="mt-5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-neutral-200">
                        Play
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
