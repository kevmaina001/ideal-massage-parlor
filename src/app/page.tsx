import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Reviews } from "@/components/Reviews";
import { Location } from "@/components/Location";
import { Booking } from "@/components/Booking";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { FloatingCta } from "@/components/FloatingCta";

export default function Home() {
  return (
    <div className="pb-16 md:pb-0">
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <About />
        <Services />
        <Reviews />
        <Location />
        <Booking />
        <Faq />
      </main>
      <Footer />
      <FloatingCta />
    </div>
  );
}
