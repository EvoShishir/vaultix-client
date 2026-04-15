import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LogoStrip from "@/components/LogoStrip";
import Features from "@/components/Features";
import MiniProof from "@/components/MiniProof";
import Pricing from "@/components/Pricing";
import JoinLogos from "@/components/JoinLogos";
import Reviews from "@/components/Reviews";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <LogoStrip label="Trusted by teams at the world's fastest-growing companies" />
      <Features />
      <MiniProof />
      <Pricing />
      <JoinLogos />
      <Reviews />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}
