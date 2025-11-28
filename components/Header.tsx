"use client";

import Link from "next/link";
import { Montserrat } from "next/font/google";
import { useState } from "react";

const montserrat = Montserrat({ weight: "700", subsets: ["latin"] });

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="absolute top-6 w-full z-50 px-6">
      <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* Logo */}
        <Link
          href="/"
          className={`${montserrat.className} text-white uppercase tracking-[4px] text-xl sm:text-2xl md:text-2xl lg:text-3xl`}
        >
          Success Story
        </Link>

        {/* Navigation - Desktop */}
        <nav className="hidden md:flex gap-10 items-center text-white/70 text-sm font-medium">
          <Link href="/stories" className="hover:text-white transition">Stories</Link>
          <Link href="/submit" className="hover:text-white transition">Share</Link>
        </nav>

        {/* CTA / Mobile */}
        <div className="md:hidden relative">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="bg-white/10 border border-white/20 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-white/20 transition"
          >
            Actions
          </button>

          {mobileMenuOpen && (
            <div className="absolute right-0 mt-2 w-40 bg-black/70 backdrop-blur-lg rounded-xl shadow-lg flex flex-col">
              <Link
                href="/stories"
                className="px-4 py-3 text-white hover:bg-white/20 transition rounded-t-xl"
                onClick={() => setMobileMenuOpen(false)}
              >
                View Stories
              </Link>
              <Link
                href="/submit"
                className="px-4 py-3 text-white hover:bg-white/20 transition rounded-b-xl"
                onClick={() => setMobileMenuOpen(false)}
              >
                Add Story
              </Link>
            </div>
          )}
        </div>

        {/* CTA - Desktop */}
        <Link
          href="/submit"
          className="hidden md:inline-block bg-white/10 border border-white/20 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-white/20 transition"
        >
          Add Story
        </Link>
      </div>
    </header>
  );
}
