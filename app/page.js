import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MarqueeStrip from "@/components/MarqueeStrip";
import FeaturedWorks from "@/components/FeaturedWorks";
import Services from "@/components/Services";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <MarqueeStrip />
      <FeaturedWorks />
      <Services />
      <About />
      <Experience />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Footer />
    </>
  );
}
