import type { Metadata } from "next";
import ContactFooter from "@/components/contact-footer";
import HomeNav from "@/components/home-nav";
import About from "@/components/home/about";
import Certificates from "@/components/home/certificates";
import Experience from "@/components/home/experience";
import Hero from "@/components/home/hero";
import Intro from "@/components/home/intro";
import Timeline from "@/components/home/timeline";
import Work from "@/components/home/work";
import JsonLd from "@/components/json-ld";
import { homeData } from "@/lib/structured-data";

// The title and description are in layout.tsx.
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <JsonLd data={homeData} />
      <HomeNav />
      <Hero />
      <main>
        <Intro />
        <Work />
        <Certificates />
        <Experience />
        <Timeline />
        <About />
      </main>
      <ContactFooter />
    </>
  );
}
