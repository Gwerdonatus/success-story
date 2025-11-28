import Link from "next/link";
import { Story } from "@/types/story";

interface StoryCardProps {
  story: Story;
  onClap?: (id: string) => void;
}

export default function StoryCard({ story, onClap = () => {} }: StoryCardProps) {
  return (
    <article className="glass rounded-2xl p-5 shadow-md transition-smooth hover:-translate-y-1">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xs text-slate-400">
            {story.category} • {story.subcategory}
          </div>
          <h3 className="mt-2 text-lg font-semibold leading-tight">{story.title}</h3>
        </div>
        <div className="text-right text-xs text-slate-500">
          {new Date(story.date).toLocaleDateString()}
        </div>
      </div>

      <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 line-clamp-4">
        {story.content}
      </p>

      <div className="mt-4 flex items-center justify-between">
        <div className="text-xs text-slate-500">— {story.author || "Anonymous"}</div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onClap(story.id)}
            className="px-3 py-1 rounded-full transition-smooth border bg-transparent flex items-center gap-2 text-sm"
          >
            <span>👏</span> <span>{story.claps || 0}</span>
          </button>
          <Link
            href={`/stories/${story.slug ?? story.id}`}
            className="text-sm underline"
          >
            Read
          </Link>
        </div>
      </div>
    </article>
  );
}
