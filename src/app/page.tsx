import { About } from "@/components/About";
import { Enquiry } from "@/components/Enquiry";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Journey } from "@/components/Journey";
import { MotionProvider } from "@/components/MotionProvider";
import { Navigation } from "@/components/Navigation";
import { Review } from "@/components/Review";
import { ScrollMotion } from "@/components/ScrollMotion";
import { Services } from "@/components/Services";
import { StructuredData } from "@/components/StructuredData";
import { Visit } from "@/components/Visit";
import { Welcome } from "@/components/Welcome";

export default function Home() {
  return (
    <MotionProvider>
      <StructuredData />
      <a
        href="#main"
        className="btn btn-dark fixed top-3 left-3 z-70 -translate-y-24 focus:translate-y-0"
      >
        Skip to content
      </a>
      <Navigation />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Journey />
        <Welcome />
        <Gallery />
        <Review />
        <Enquiry />
        <Visit />
      </main>
      <Footer />
      <ScrollMotion />
    </MotionProvider>
  );
}
