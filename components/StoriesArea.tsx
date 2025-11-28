import { Story } from "@/types/story";
import StoryCard from "./StoryCard";

interface StoriesGridProps {
  stories?: Story[];
  onClap: (id: string) => void;
}

export default function StoriesGrid({
  stories = [] as Story[],
  onClap,
}: StoriesGridProps) {
  if (!stories || stories.length === 0) {
    return (
      <div className="py-12 text-center text-slate-500">
        No stories yet — be the first to share yours.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {stories.map((s) => (
        <StoryCard key={s.id} story={s} onClap={onClap} />
      ))}
    </div>
  );
}
