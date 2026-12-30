import ContactFooter from "@/components/contact-footer";
import HomeNav from "@/components/home-nav";
import About from "@/components/home/about";
import AI from "@/components/home/ai";
import Experience from "@/components/home/experience";
import Hero from "@/components/home/hero";
import Intro from "@/components/home/intro";
import Work from "@/components/home/work";

export default function Home() {
  return (
    <>
      <HomeNav />
      <Hero />
      <main>
        <Intro />
        <Work />
        <AI />
        <Experience />
        <About />
      </main>
      <ContactFooter />
    </>
  );
}
