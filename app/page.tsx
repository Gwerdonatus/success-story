import Hero from "@/components/Hero";
import WizardTeaser from "@/components/WizardTeaser";
import storiesData from "@/data/stories.json";
import Link from "next/link";
import { Story } from "@/types/story";
import BrownBackground from "@/components/BrownBackground";

export const revalidate = 60;

export default function HomePage() {
  const stories: Story[] = storiesData;

  // Story of the Day
  const sod: Story | null = stories.length > 0 ? stories[0] : null;

  return (
    <main>
      <Hero />

      {/* Wizard teaser section */}
      <WizardTeaser />
      <BrownBackground />

      <section className="max-w-6xl mx-auto px-4 py-8">
        {sod && (
          <div className="mb-8">
            <h2 className="text-sm font-semibold text-indigo-600">
              Story of the Day
            </h2>

            <article className="mt-3 glass rounded-3xl p-6 shadow-lg flex flex-col sm:flex-row gap-4 items-center">
              <div className="flex-1">
                <div className="text-xs text-slate-400">
                  {sod.category} • {sod.subcategory}
                </div>

                <h3 className="mt-2 text-3xl font-bold">{sod.title}</h3>

                <p
                  className="mt-3 text-slate-600 dark:text-slate-300"
                  style={{
                    display: "-webkit-box",
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                    WebkitLineClamp: 3,
                  }}
                >
                  {sod.content}
                </p>

                <div className="mt-4 flex items-center gap-4">
                  <div className="text-sm text-slate-500">— {sod.author}</div>
                  <Link href={`/stories/${sod.slug}`} className="text-sm underline">
                    Read full story
                  </Link>
                </div>
              </div>

              <div className="w-40 text-center">
                <div className="text-xs text-slate-400">Claps</div>
                <div className="mt-2 text-3xl font-semibold">{sod.claps}</div>
              </div>
            </article>
          </div>
        )}

        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Recent Stories</h2>
          <p className="text-sm text-slate-500 hidden sm:block">
            Browse by category or search to find what moves you.
          </p>
        </div>
      </section>
    </main>
  );
}
