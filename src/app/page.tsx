import { Contact } from "@/components/sections/Contact";
import { DemoChat } from "@/components/sections/DemoChat";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { Marquee } from "@/components/sections/Marquee";
import { Navbar } from "@/components/sections/Navbar";
import { Process } from "@/components/sections/Process";
import { Projects } from "@/components/sections/Projects";
import { Reach } from "@/components/sections/Reach";
import { Services } from "@/components/sections/Services";
import { Team } from "@/components/sections/Team";

export default function Home() {
  return (
    <>
      <a
        href="#servicios"
        className="sr-only z-[100] rounded-full bg-green px-4 py-2 text-on-green focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Manifesto />
        <Services />
        <Process />
        <DemoChat />
        <Projects />
        <Reach />
        <Team />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
