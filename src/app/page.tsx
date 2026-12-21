import { Footer } from "@/components/Footer";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { IntroScreen } from "@/components/ui/IntroScreen";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { About } from "@/components/sections/About";
import { BestSellers } from "@/components/sections/BestSellers";
import { Contact } from "@/components/sections/Contact";
import { Feedback } from "@/components/sections/Feedback";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { MenuSection } from "@/components/sections/MenuSection";
import { Visit } from "@/components/sections/Visit";

export default function Page() {
  return (
    <MotionProvider>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-berry px-5 py-2 text-milk focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <IntroScreen />
      <div className="bg-latte/60 px-5 py-2.5 text-cocoa">
        <Disclaimer className="mx-auto max-w-3xl text-[0.8rem] leading-snug" />
      </div>
      <Navbar />
      <main id="main">
        <Hero />
        <MenuSection />
        <BestSellers />
        <About />
        <Gallery />
        <Feedback />
        <Visit />
        <Contact />
      </main>
      <Footer />
    </MotionProvider>
  );
}
