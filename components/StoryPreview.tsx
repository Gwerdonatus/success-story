"use client";
import { useState } from "react";
import { Story } from "@/types/story";

interface StoryPreviewProps {
  story: Story;
}

export default function StoryPreview({ story }: StoryPreviewProps) {
  const [open, setOpen] = useState(false);
  if (!story) return null;

  return (
    <>
      <button onClick={() => setOpen(true)} className="text-left w-full">
        {/* Compact preview button */}
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <article className="relative z-10 max-w-3xl w-full glass rounded-2xl p-6 shadow-xl">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-sm text-slate-400">{story.category} • {story.subcategory}</div>
                <h3 className="mt-1 text-2xl font-bold">{story.title}</h3>
                <div className="text-xs text-slate-500 mt-1">— {story.author}</div>
              </div>
              <button onClick={() => setOpen(false)} className="text-slate-500">✕</button>
            </div>

            <div className="mt-4 text-slate-700 dark:text-slate-200">
              <p className="whitespace-pre-wrap">{story.content}</p>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(story.title + " — Read more")}`}
                target="_blank"
                className="text-sm px-3 py-2 rounded-full border"
              >
                Share
              </a>
              <button
                onClick={() => setOpen(false)}
                className="text-sm px-3 py-2 rounded-full bg-indigo-600 text-white"
              >
                Close
              </button>
            </div>
          </article>
        </div>
      )}
    </>
  );
}
