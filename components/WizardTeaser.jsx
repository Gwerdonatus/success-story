"use client";

import Link from "next/link";
import Image from "next/image";

const testimonials = [
  {
    quote: "I started with a small project from my bedroom. Today, it reaches thousands. Persistence is everything.",
    author: "Ada, Tech Entrepreneur",
    contact: "ada@example.com"
  },
  {
    quote: "I failed three times before I found the approach that worked. Keep experimenting, your moment will come.",
    author: "John, Creative Designer",
    contact: null
  },
  {
    quote: "Sharing my story opened doors I didn’t know existed. Don’t underestimate the power of storytelling.",
    author: "Fatima, Community Leader",
    contact: "fatima@gmail.com"
  },
  {
    quote: "Every small step counted. The key was consistency over perfection.",
    author: "David, Startup Founder",
    contact: null
  },
  {
    quote: "I never imagined my journey could help others, but here we are — inspiring one person at a time.",
    author: "Chiamaka, Educator",
    contact: null
  }
];

export default function WizardTeaser() {
  return (
    <section className="relative min-h-screen overflow-hidden text-white">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/brown.jpg"
          alt="Brown Leaves Background"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-linear-to-br from-[#3e2a1a]/20 via-[#5b3f2e]/10 to-[#2f1a0f]/20" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 md:py-44 flex flex-col lg:flex-row items-start gap-16">
        {/* Left: Text Section */}
        <div className="flex-1 space-y-8 text-center lg:text-left">
          <p className="text-amber-200 text-sm md:text-base font-semibold tracking-widest uppercase">
            New • Guided Story Builder
          </p>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-white drop-shadow-md">
            <span className="text-amber-100">
              Your Story
            </span>
            <br />
            <span className="text-white">Deserves to Be Heard</span>
          </h2>

          <p className="text-lg md:text-xl text-gray-200 max-w-lg leading-relaxed">
            Join thousands who’ve turned their struggles, growth, and gratitude into powerful stories that inspire the world. Your journey matters—and it starts here.
          </p>

          {/* Wizard Steps */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-md mx-auto lg:mx-0">
            {[
              { emoji: "📝", title: "Answer Guided Questions" },
              { emoji: "💭", title: "Reflect on Your Journey" },
              { emoji: "💖", title: "Honor Your Supporters" },
              { emoji: "🌿", title: "Get Shareable Visuals" },
            ].map((step, i) => (
              <div
                key={i}
                className="flex items-start gap-4 p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 hover:scale-105 transition-all duration-300"
              >
                <div className="text-2xl">{step.emoji}</div>
                <p className="text-gray-100 font-medium">{step.title}</p>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <Link
            href="/submit"
            className="mt-8 inline-flex items-center gap-4 px-10 py-4 text-lg font-bold text-white bg-[#5b3f2e] rounded-full shadow-lg hover:bg-[#4a3225] transition-colors duration-300"
          >
            Start Sharing Your Story
            <svg
              className="w-6 h-6 group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5-5 5" />
            </svg>
          </Link>
        </div>

        {/* Right: Testimonials / Success Stories */}
        <div className="flex-1 flex flex-col gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="relative group bg-white/10 backdrop-blur-md border border-white/10 rounded-3xl p-6 shadow-lg hover:scale-105 transition-transform duration-500"
            >
              <blockquote className="text-gray-100 text-lg font-semibold leading-snug mb-3">
                “{t.quote}”
              </blockquote>
              <p className="text-gray-300 italic text-sm">{t.author}</p>
              {t.contact && (
                <p className="text-gray-400 text-xs mt-2">
                  📧 <a href={`mailto:${t.contact}`} className="underline hover:text-gray-200">{t.contact}</a>
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
