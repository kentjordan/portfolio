import type { Metadata } from "next";
import { Inter } from "next/font/google";
import NextTopLoader from "nextjs-toploader";
import ScrollMotion from "@/components/scroll-motion";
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
  // The address people share. Link previews load their image from here, so it
  // has to be one that works.
  metadataBase: new URL("https://kjordan.vercel.app"),
  title: { default: "Kent Jordan", template: "%s | Kent Jordan" },
  description:
    "Kent John Jordan, a full-stack developer and AI engineer turning ideas into software customers love.",
  // Link previews show the name, on the image from opengraph-image.tsx. Pages
  // shouldn't set their own openGraph: it would replace this one and its image.
  openGraph: {
    type: "website",
    title: "Kent John B. Jordan",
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
      </body>
    </html>
  );
}
