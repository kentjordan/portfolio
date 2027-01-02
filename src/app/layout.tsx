import type { Metadata } from "next";
import { Inter } from "next/font/google";
import NextTopLoader from "nextjs-toploader";
import { Analytics } from "@vercel/analytics/next";
import ScrollMotion from "@/components/scroll-motion";
import { siteUrl } from "@/lib/site";
import "./globals.css";
import "./motion.css";

// Not preloaded: Apple devices use San Francisco and never need it. Other
// devices download it when the text asks for it.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Kent John Jordan | Filipino Full-Stack Developer & AI Engineer",
    template: "%s | Kent John Jordan",
  },
  description:
    "Kent John Jordan is a Filipino full-stack developer and AI engineer based in Bacolod City, Philippines. See the apps, machine learning projects, and award-winning AI thesis.",
  // Lets Google show a page's pictures large in its results.
  robots: { "max-image-preview": "large" },
  // Link previews show the name, on the image from opengraph-image.tsx. Pages
  // shouldn't set their own openGraph: it would replace this one and its image.
  openGraph: {
    type: "website",
    title: "Kent John Jordan",
  },
  // X falls back to the Open Graph image and title.
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // data-scroll-behavior: Next.js jumps straight to the top on a page change
  // instead of smooth-scrolling there; links within a page still scroll smoothly.
  return (
    <html lang='en' data-scroll-behavior='smooth' className={inter.variable}>
      <body>
        {/* Progress bar across the top of the screen during route changes.
            Same-page hash links only scroll, so they don't show it. */}
        <NextTopLoader
          color='#0071ec'
          height={3}
          showSpinner={false}
          showForHashAnchor={false}
        />
        <div className='page'>{children}</div>
        <ScrollMotion />
        {/* Vercel Web Analytics: counts visitors and page views. */}
        <Analytics />
      </body>
    </html>
  );
}
