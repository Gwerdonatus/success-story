import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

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
  metadataBase: new URL("https://successstories.vercel.app"), // change to your domain later
  openGraph: {
    title: "Success Story",
    description: "Real people. Real wins. Read to feel inspired.",
    url: "https://successstories.vercel.app",
    siteName: "Success Story",
    images: [
      {
        url: "/og-image.png", // <-- we’ll create this later
        width: 1200,
        height: 630,
        alt: "Success Story - Real People, Real Wins",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Success Story",
    description: "Real people. Real wins. Read to feel inspired.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-screen bg-linear-to-b from-[#2c1b14] via-[#3a241c] to-black text-slate-100">

        {/* GLOBAL HEADER */}
        <Header />

        {/* PAGE CONTENT */}
        <main className="min-h-screen">
          {children}
        </main>

        {/* BEAUTIFUL FOOTER */}
        <Footer />

      </body>
    </html>
  );
}
