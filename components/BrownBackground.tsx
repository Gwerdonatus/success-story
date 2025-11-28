"use client";

import Image from "next/image";

export default function BrownBackground() {
  return (
    <section className="relative w-full h-96 md:h-[500px] lg:h-[600px] overflow-hidden rounded-3xl shadow-xl">
      {/* Background Image */}
      <Image
        src="/brown.jpg"
        alt="Brown Leaves Background"
        fill
        className="object-cover object-center"
        priority
      />

      {/* Dark overlay for contrast */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Optional subtle gradient overlay for depth */}
      <div className="absolute inset-0 bg-linear-to-br from-[#3e2a1a]/20 via-[#5b3f2e]/10 to-[#2f1a0f]/20" />

      {/* Text / Goal Statement */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6">
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white drop-shadow-md leading-tight">
          Stories Inspire Growth
        </h2>
        <p className="mt-4 text-base md:text-lg lg:text-xl text-gray-200 max-w-2xl leading-relaxed">
          Every story shared here is a seed of inspiration. By reading journeys of resilience, learning from challenges, and celebrating small victories, you discover that growth is possible even after struggle. Share your story, inspire others, and join a community where experiences guide, motivate, and uplift.
        </p>
        <p className="mt-6 text-gray-300 text-lg md:text-xl">— Gwer Donatus</p>
        {/* Optional CTA */}
        <a
          href="/submit"
          className="mt-6 inline-block px-8 py-3 text-lg font-semibold text-white bg-[#5b3f2e] rounded-full shadow-lg hover:bg-[#4a3225] transition-colors duration-300"
        >
          Share Your Story
        </a>
      </div>
    </section>
  );
}
