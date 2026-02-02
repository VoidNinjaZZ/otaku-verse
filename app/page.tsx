import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="bg-[#0b061f] text-white">

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-700/40 via-pink-600/20 to-blue-600/30 blur-2xl" />

        <div className="relative max-w-7xl mx-auto px-6 py-28 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
              Step Into the <br />
              <span className="text-pink-400">Otaku-Verse</span>
            </h1>

            <p className="mt-6 text-lg text-gray-300 max-w-lg">
              Dive into the world of Anime & Manga. Discover trending shows,
              reviews, and connect with the otaku community.
            </p>

            <div className="mt-8 flex gap-4">
              <Link
                href="/signup"
                className="bg-pink-500 hover:bg-pink-600 px-6 py-3 rounded-xl font-semibold"
              >
                Join Now
              </Link>
              <Link
                href="/explore"
                className="border border-white/20 px-6 py-3 rounded-xl font-semibold hover:bg-white/10"
              >
                Explore Now
              </Link>
            </div>
          </div>

          <div className="relative w-full h-[420px]">
            <Image
              src="/images/hero-anime.png"
              alt="Otaku Verse Hero"
              fill
              className="object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* ================= TRENDING ANIME ================= */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-bold">🔥 Trending Anime</h2>
          <Link href="/anime" className="text-pink-400">
            View All →
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {trendingAnime.map((anime) => (
            <div
              key={anime.title}
              className="bg-[#151030] rounded-2xl overflow-hidden hover:scale-[1.03] transition"
            >
              <div className="relative h-52">
                <Image
                  src={anime.image}
                  alt={anime.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-4">
                <h3 className="font-semibold mb-1">{anime.title}</h3>
                <p className="text-sm text-gray-400 mb-4">
                  Episode {anime.episode}
                </p>

                <button className="w-full bg-pink-500 py-2 rounded-lg font-medium">
                  Watch Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= LATEST REVIEWS ================= */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-bold">📝 Latest Reviews</h2>
          <Link href="/reviews" className="text-pink-400">
            View All →
          </Link>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {reviews.map((review) => (
            <div
              key={review.title}
              className="bg-[#151030] rounded-2xl p-5 hover:bg-[#1d1645] transition"
            >
              <h3 className="font-semibold mb-2">{review.title}</h3>
              <p className="text-sm text-gray-400 mb-4">
                {review.description}
              </p>
              <Link href={review.slug} className="text-pink-400 text-sm">
                Read More →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ================= COMMUNITY CTA ================= */}
      <section className="bg-gradient-to-r from-purple-700 via-pink-600 to-purple-700">
        <div className="max-w-5xl mx-auto px-6 py-20 text-center">
          <h2 className="text-4xl font-extrabold mb-6">
            Join the Otaku Community
          </h2>

          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            Discuss anime, share reviews, post fan art, and connect with fellow
            otakus worldwide.
          </p>

          <Link
            href="/community"
            className="bg-black/30 hover:bg-black/40 px-8 py-4 rounded-xl font-semibold"
          >
            Join Forums
          </Link>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="font-bold text-lg">Otaku-Verse</p>

          <nav className="flex gap-6 text-sm text-gray-300">
            <Link href="/">Home</Link>
            <Link href="/anime">Anime</Link>
            <Link href="/manga">Manga</Link>
            <Link href="/community">Community</Link>
          </nav>

          <p className="text-xs text-gray-500">
            © 2026 Otaku-Verse. All rights reserved.
          </p>
        </div>
      </footer>

    </main>
  );
}

/* ================= MOCK DATA ================= */

const trendingAnime = [
  {
    title: "Demon Slayer",
    episode: 6,
    image: "/images/demon-slayer.jpg",
  },
  {
    title: "Spy x Family",
    episode: 10,
    image: "/images/spy-family.jpg",
  },
  {
    title: "My Hero Academia",
    episode: 20,
    image: "/images/mha.jpg",
  },
  {
    title: "One Piece",
    episode: 1072,
    image: "/images/one-piece.jpg",
  },
];

const reviews = [
  {
    title: "Jujutsu Kaisen – Season 2",
    description: "Dark, intense and beautifully animated.",
    slug: "/reviews/jujutsu-kaisen",
  },
  {
    title: "Chainsaw Man (Manga)",
    description: "Wild storytelling with raw emotions.",
    slug: "/reviews/chainsaw-man",
  },
  {
    title: "Bleach: Thousand-Year Blood War",
    description: "A legendary return with insane visuals.",
    slug: "/reviews/bleach-tybw",
  },
  {
    title: "One Piece – Wano Arc",
    description: "Peak world-building and emotional payoff.",
    slug: "/reviews/one-piece-wano",
  },
];
