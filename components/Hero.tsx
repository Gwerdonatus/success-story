"use client";

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import storiesData from "@/data/stories.json";
import { Story } from "@/types/story";

export default function Hero() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Story[]>([]);
  const [allStories, setAllStories] = useState<Story[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Load dynamic stories and merge with static
  useEffect(() => {
    async function loadStories() {
      try {
        const res = await fetch("/api/stories");
        const dynamicStories: Story[] = res.ok ? await res.json() : [];
        setAllStories([...(dynamicStories || []), ...(storiesData || [])]);
      } catch {
        setAllStories(storiesData || []);
      }
    }
    loadStories();
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (inputRef.current && e.target !== inputRef.current) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filter stories
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);

    if (!value.trim()) {
      setResults([]);
      setShowDropdown(false);
      return;
    }

    const lower = value.toLowerCase();
    const filtered = allStories.filter((story) =>
      [story.title, story.category, story.subcategory, story.content].some(
        (f) => f?.toLowerCase().includes(lower)
      )
    );

    setResults(filtered.slice(0, 20));
    setShowDropdown(true);
  };

  const handleSearchClick = () => {
    if (!query.trim()) return;
    const lower = query.toLowerCase();
    const filtered = allStories.filter((story) =>
      [story.title, story.category, story.subcategory, story.content].some(
        (f) => f?.toLowerCase().includes(lower)
      )
    );
    setResults(filtered);
    setShowDropdown(true);
  };

  // Dropdown
  const renderDropdown = () => {
    if (!showDropdown || !inputRef.current) return null;
    const rect = inputRef.current.getBoundingClientRect();

    return createPortal(
      <div
        className="fixed bg-white rounded-xl shadow-xl overflow-y-auto max-h-96 z-9999"
        style={{
          top: rect.bottom + 8,
          left: rect.left,
          width: rect.width,
        }}
      >
        {results.length > 0 ? (
          results.map((story) => {
            const slug = story.slug ?? `static-${story.title}`;
            return (
              <div
                key={slug}
                className="block px-4 py-3 hover:bg-gray-100 cursor-pointer text-black"
                onMouseDown={() => {
                  setShowDropdown(false);
                  router.push(`/stories/${slug}`);
                }}
              >
                <div className="font-semibold">{story.title}</div>
                <div className="text-sm text-gray-700">
                  {story.category} • {story.subcategory}
                </div>
              </div>
            );
          })
        ) : (
          <div className="px-4 py-3 text-black">
            No stories found for "{query}"
          </div>
        )}
      </div>,
      document.body
    );
  };

  return (
    <section className="relative min-h-screen overflow-hidden text-white">
      {/* Background */}
      <div className="absolute inset-0 bg-linear-to-b from-[#4a2c24] via-[#5b382e] to-[#2f1a14]" />
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" />

      {/* Hero text */}
      <div className="relative z-10 text-center pt-28 pb-12 px-6">
        <h1 className="text-4xl md:text-6xl font-semibold tracking-wide leading-tight">
          A Living Archive of
          <span className="block mt-2 text-white/80 italic">Human Stories & Memories</span>
        </h1>

        <p className="mt-4 max-w-xl mx-auto text-white/70 text-base leading-relaxed">
          Not just stories. Reflections. Journeys. Fragments of your becoming — organized like sacred folders across time and experience.
        </p>

        <p className="mt-2 text-xs uppercase tracking-[4px] text-white/50">Your life. Your archive.</p>

        {/* Search bar */}
        <div className="mt-8 flex justify-center relative">
          <div className="flex w-full max-w-xl bg-white/10 backdrop-blur-lg border border-white/20 rounded-full overflow-hidden relative">
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={handleInputChange}
              placeholder="Search stories, folders, memories..."
              className="flex-1 bg-transparent px-6 py-3 text-white placeholder:text.white/50 focus:outline-none"
            />
            <button
              onClick={handleSearchClick}
              className="bg-[#8b5a44] hover:bg-[#9c6a52] px-6 py-3 text-white font-semibold transition"
            >
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Floating Cards */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-20">
        <UserActionCard name="Johnny" action="added 3 memories to" title="The Moon Journals" />
        <FolderCard folder="Trippin’ Through Silence" count="2,786 stories" />
        <FolderCard folder="The Moon Diaries" count="696 stories" />
        <UserActionCard name="Jolie" action="released a memory from" title="Trippin’ Through Silence" verified />
      </div>

      {/* Dropdown */}
      {renderDropdown()}
    </section>
  );
}

/* USER ACTION CARD */
function UserActionCard({ name, action, title, verified }: { name: string; action: string; title: string; verified?: boolean }) {
  return (
    <div className="relative group h-72">
      <div className="absolute inset-0 bg-black/30 rounded-[28px] blur-lg"></div>
      <div className="relative h-full w-full backdrop-blur-xl bg-white/15 border border-white/20 rounded-[28px] shadow-2xl p-6 flex flex-col justify-between transition-all duration-500 group-hover:scale-[1.05]">
        <div className="w-14 h-14 rounded-full bg-white/20 mx-auto flex items-center justify-center text-white text-xl">👤</div>
        <div className="text-center text-white space-y-1">
          <h3 className="text-lg font-semibold flex items-center justify-center gap-1">
            {name} {verified && <span className="text-xs bg-white/30 px-2 rounded-full">✔</span>}
          </h3>
          <p className="text-sm text-white/70 italic tracking-wide">{action}</p>
          <p className="mt-3 text-[15px] text-white font-medium">“{title}”</p>
          <p className="text-xs uppercase tracking-[3px] text-white/50 mt-1">A moment preserved</p>
        </div>
        <div className="bg-black/60 rounded-2xl px-4 py-3 text-center">
          <p className="text-white font-medium">{title}</p>
        </div>
      </div>
    </div>
  );
}

/* FOLDER CARD */
function FolderCard({ folder, count }: { folder: string; count: string }) {
  return (
    <div className="relative group h-72">
      <div className="absolute inset-0 bg-black/30 rounded-[28px] blur-lg"></div>
      <div className="relative h-full w-full backdrop-blur-xl bg-white/15 border border-white/20 rounded-[28px] overflow-hidden shadow-2xl transition-all duration-500 group-hover:scale-[1.05]">
        <div className="absolute bottom-0 left-0 right-0 h-[72%] bg-black/60 rounded-t-[30px] px-5 py-4">
          <div className="absolute -top-6 left-6 bg-black/70 px-4 py-1 rounded-xl text-xs uppercase tracking-wide text-white/80">Archive</div>
          <div className="absolute bottom-4 left-5 text-white">
            <p className="text-xs uppercase tracking-[3px] text-white/50 mb-1">Memory Folder</p>
            <h3 className="text-lg font-semibold leading-tight">{folder}</h3>
            <p className="text-sm text-white/70 italic">{count} lived moments</p>
          </div>
        </div>
      </div>
    </div>
  );
}
