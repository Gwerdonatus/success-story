"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Header from "@/components/Header";
import storiesData from "@/data/stories.json";
import { FaTwitter, FaFacebookF, FaLinkedinIn, FaLink } from "react-icons/fa";

export default function StoryPage() {
  const { slug } = useParams();

  const [story, setStory] = useState(null);
  const [claps, setClaps] = useState(0);
  const [pageUrl, setPageUrl] = useState("");

  useEffect(() => {
    if (!slug) return;

    setPageUrl(window.location.href);

    async function loadStory() {
      // Handle static stories
      if (slug.startsWith("static-")) {
        const idx = parseInt(slug.replace("static-", ""), 10);
        const s = storiesData[idx];

        if (!s) {
          setStory(undefined);
          return;
        }

        setStory({ ...s, _static: true, _staticIndex: idx });
        setClaps(s.claps || 0);
        return;
      }

      // Fetch from Supabase API
      try {
        const res = await fetch(`/api/stories/${slug}`);
        if (!res.ok) {
          setStory(undefined);
          return;
        }

        const data = await res.json();
        setStory(data);
        setClaps(data.claps || 0);
      } catch (err) {
        console.error("Fetch error:", err);
        setStory(undefined);
      }
    }

    loadStory();
  }, [slug]);

  if (story === null) {
    return <div className="min-h-screen text-white flex items-center justify-center">Loading...</div>;
  }

  if (story === undefined) {
    return <div className="min-h-screen text-white flex items-center justify-center">Story not found.</div>;
  }

  const handleCopyLink = async () => {
    await navigator.clipboard.writeText(pageUrl);
    alert("Link copied to clipboard!");
  };

  const handleClap = async () => {
    if (story._static) {
      setClaps((prev) => prev + 1);
      return;
    }

    try {
      const res = await fetch(`/api/stories/${story.slug}`, {
        method: "POST",
      });

      const json = await res.json();
      setClaps(json.story?.claps ?? claps + 1);
    } catch {
      setClaps((prev) => prev + 1);
    }
  };

  return (
    <section className="relative min-h-screen text-white overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-[#4a2c24] via-[#5b382e] to-[#2f1a14]" />
      <div className="absolute inset-0 bg-black/20 backdrop-blur-md" />

      <Header />

      <main className="relative z-10 flex flex-col items-center px-6 py-20">
        <div className="w-full max-w-3xl bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-10 shadow-2xl">

          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            {story.title}
          </h1>

          <p className="text-sm text-white/70 mb-6">
            {story.category} → {story.subcategory} | by {story.author || "Anonymous"}
          </p>

          <div className="space-y-6 text-white/90 mb-8">
            {(story.content || "").split("\n").map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {/* Author Info */}
          <div className="mb-8 p-4 bg-white/10 rounded-xl border border-white/20">
            <h3 className="font-semibold mb-2">Contact the Author</h3>

            <p className="text-sm text-white/70 mb-1">
              {story.email ? (
                <>
                  Email:{" "}
                  <a
                    href={`mailto:${story.email}`}
                    className="underline hover:text-blue-400"
                  >
                    {story.email}
                  </a>
                </>
              ) : (
                "Email not provided"
              )}
            </p>

            <p className="text-sm text-white/70">
              {story.social_media || story.socialMedia ? (
                <>
                  Social Media:{" "}
                  <a
                    href={story.social_media || story.socialMedia}
                    target="_blank"
                    rel="noreferrer"
                    className="underline hover:text-blue-400"
                  >
                    {story.social_media || story.socialMedia}
                  </a>
                </>
              ) : (
                "Social Media not provided"
              )}
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
            <button
              onClick={handleClap}
              className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full hover:bg-white/30 transition"
            >
              👏 {claps}
            </button>

            <div className="flex gap-3 flex-wrap items-center">
              <a
                href={`https://twitter.com/share?text=${encodeURIComponent(story.title)}&url=${encodeURIComponent(pageUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/20 px-4 py-2 rounded-full hover:bg-white/30 transition"
              >
                <FaTwitter />
              </a>

              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/20 px-4 py-2 rounded-full hover:bg-white/30 transition"
              >
                <FaFacebookF />
              </a>

              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/20 px-4 py-2 rounded-full hover:bg-white/30 transition"
              >
                <FaLinkedinIn />
              </a>

              <button
                onClick={handleCopyLink}
                className="bg-white/20 px-4 py-2 rounded-full hover:bg-white/30 transition"
              >
                <FaLink />
              </button>
            </div>
          </div>

        </div>
      </main>
    </section>
  );
}
