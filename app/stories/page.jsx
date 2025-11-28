"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import storiesData from "@/data/stories.json";
import { Inter } from "next/font/google";
import Link from "next/link";

const inter = Inter({ weight: "600", subsets: ["latin"] });

const cardColors = [
  "bg-[#4a2c24]/80",
  "bg-[#5b382e]/80",
  "bg-[#3e3e3e]/80",
  "bg-[#6a4f3b]/80",
  "bg-[#2f2f2f]/80",
  "bg-[#7a5043]/80"
];

export default function StoriesPage() {
  const [stories, setStories] = useState([]);
  const [allStories, setAllStories] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    async function loadStories() {
      try {
        const res = await fetch("/api/stories");
        const dynamic = res.ok ? await res.json() : [];
        const combined = [...(dynamic || []), ...(storiesData || [])];

        setStories(combined);
        setAllStories(combined);
      } catch {
        setStories(storiesData || []);
        setAllStories(storiesData || []);
      }
    }

    loadStories();
  }, []);

  // FULL SEARCH THAT WORKS CORRECTLY
  const handleSearchClick = () => {
    if (!query.trim()) {
      setStories(allStories);
      return;
    }

    const lower = query.toLowerCase().trim();

    const results = allStories.filter((story) => {
      const titleMatch = story.title?.toLowerCase().includes(lower);
      const authorMatch = story.author?.toLowerCase().includes(lower);
      const categoryMatch = story.category?.toLowerCase().includes(lower);
      const subMatch = story.subcategory?.toLowerCase().includes(lower);

      return titleMatch || authorMatch || categoryMatch || subMatch;
    });

    setStories(results);
  };

  // Reset when input is cleared
  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);

    if (!value.trim()) {
      setStories(allStories);
    }
  };

  return (
    <section className="relative min-h-screen text-white overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-[#4a2c24] via-[#5b382e] to-[#2f1a14]" />
      <div className="absolute inset-0 bg-black/20 backdrop-blur-md" />

      <Header />

      <main className="relative z-10 flex flex-col items-center px-6 py-20 space-y-12">

        {/* MAIN TITLE */}
        <h1 className={`${inter.className} text-4xl md:text-5xl font-bold text-center`}>
          Change your life
        </h1>

        {/* SUBHEADER */}
        <p className="max-w-2xl text-center text-white/70 text-lg leading-relaxed -mt-4">
          Your story matters. Every memory, every step, every victory —
          all preserved within millions of shared journeys across this living archive.
        </p>

        {/* SEARCH BAR */}
        <div className="mt-6 flex justify-center relative w-full">
          <div className="flex w-full max-w-xl bg-white/10 backdrop-blur-lg border border-white/20 rounded-full overflow-hidden">
            <input
              type="text"
              value={query}
              onChange={handleInputChange}
              placeholder="Search by title, author, category..."
              className="flex-1 bg-transparent px-6 py-3 text-white placeholder:text-white/50 focus:outline-none"
            />

            <button
              onClick={handleSearchClick}
              className="bg-[#8b5a44] hover:bg-[#9c6a52] px-6 py-3 text-white font-semibold transition"
            >
              Search
            </button>
          </div>
        </div>

        {/* STORY LIST */}
        {stories.length === 0 ? (
          <p className="text-white/70 text-lg mt-10">No stories found.</p>
        ) : (
          stories.map((story, idx) => {
            const colorClass = cardColors[idx % cardColors.length];
            const slug = story.slug ?? `static-${idx}`;

            return (
              <div
                key={idx}
                className={`w-full max-w-3xl ${colorClass} backdrop-blur-xl border border-white/20 rounded-3xl p-10 shadow-2xl`}
              >
                <h2 className="text-2xl md:text-3xl font-semibold mb-2">
                  {story.title}
                </h2>

                <p className="text-sm text-white/70 mb-4">
                  {story.category} → {story.subcategory} | by {story.author || "Anonymous"}
                </p>

                <div className="space-y-4 text-white/90 mb-4">
                  {(story.content || "").substring(0, 200)}...
                </div>

                <div className="flex justify-between items-center mt-6">
                  <div className="flex gap-3 items-center">
                    <Link
                      href={`/stories/${slug}`}
                      className="px-4 py-2 rounded-full bg-white/20 hover:bg-white/30 transition"
                    >
                      Read Full Story
                    </Link>

                    <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-white/20 text-white/90">
                      👏 {story.claps ?? 0}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </main>
    </section>
  );
}
