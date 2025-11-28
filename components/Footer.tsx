"use client";

import Link from "next/link";
import { FaTwitter, FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative mt-32 text-white">
      {/* Background layers */}
      <div className="absolute inset-0 bg-linear-to-t from-[#2f1a14] via-[#3b241d] to-transparent" />
      <div className="absolute inset-0 bg-black/30 backdrop-blur-md" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* Brand + Intro */}
          <div>
            <h3 className="text-2xl font-bold mb-3">Success Stories</h3>
            <p className="text-sm text-white/70 leading-relaxed">
              A space to share real journeys, struggles, victories and growth.
              Built to inspire the next generation through stories of life, faith,
              hustle and purpose.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3 text-white/80 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/stories" className="hover:text-white transition">
                  Stories
                </Link>
              </li>
              <li>
                <Link href="/submit" className="hover:text-white transition">
                  Submit a Story
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition">
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Social + CTA */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Connect with Us</h4>
            <div className="flex gap-4 mb-6">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition"
              >
                <FaTwitter />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition"
              >
                <FaInstagram />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition"
              >
                <FaLinkedin />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition"
              >
                <FaGithub />
              </a>
            </div>

            <p className="text-sm text-white/70">
              Want to share your journey?  
              <Link href="/submit" className="underline ml-1 hover:text-white">
                Submit your story →
              </Link>
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mt-12 pt-6 text-center text-sm text-white/50">
          © {new Date().getFullYear()} Success Stories. All rights reserved.  
          <span className="block mt-2 text-xs text-white/30">
            Built with 💗 by Gwer Donatus
          </span>
        </div>
      </div>
    </footer>
  );
}
