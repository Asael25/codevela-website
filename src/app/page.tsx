import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Portfolio from "@/components/sections/Portfolio";
import Pricing from "@/components/sections/Pricing";
import Process from "@/components/sections/Process";
import Benefits from "@/components/sections/Benefits";
import TechStack from "@/components/sections/TechStack";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import CtaBanner from "@/components/sections/CtaBanner";

export default function Home() {
  return (
    <>
      <a
        href="#portofolio"
        className="fixed top-3 left-3 z-[60] -translate-y-20 bg-ink px-5 py-3 text-paper focus:translate-y-0"
      >
        Langsung ke portofolio
      </a>
      <Navbar />
      <main>
        <Hero />
        <Portfolio />
        <Pricing />
        <Process />
        <Benefits />
        <TechStack />
        <Testimonials />
        <FAQ />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
