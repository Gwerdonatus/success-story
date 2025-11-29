// app/layout.tsx
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StoryMate from "@/components/StoryMate";

export const metadata = {
  title: {
    default: "Success Story",
    template: "%s | Success Story",
  },
  description: "Real people. Real wins. Read to feel inspired.",
  keywords: [
    "success stories",
    "life stories",
    "inspiration",
    "motivation",
    "real journeys",
  ],
  metadataBase: new URL("https://successstories.vercel.app"),
  openGraph: {
    title: "Success Story",
    description: "Real people. Real wins. Read to feel inspired.",
    url: "https://successstories.vercel.app",
    siteName: "Success Story",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Success Story – Real People, Real Wins",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Success Story",
    description: "Real people. Real wins. Read to feel inspired.",
    images: ["/og-image.png"],
    creator: "@successstory",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-screen bg-linear-to-b from-[#2c1b14] via-[#3a241c] to-black text-slate-100">

        {/* GLOBAL HEADER */}
        <Header />

        <main className="min-h-screen relative">
          {children}

          {/* STORYMATE CHATBOT */}
          <StoryMate />
        </main>

        {/* GLOBAL FOOTER */}
        <Footer />

      </body>
    </html>
  );
}
