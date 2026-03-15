import Navbar from "@/components/ui/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import FeaturedProducts from "@/components/sections/FeaturedProducts";
import AboutCraft from "@/components/sections/AboutCraft";
import HandmadeProcess from "@/components/sections/HandmadeProcess";
import Gallery from "@/components/sections/Gallery";
import Testimonials from "@/components/sections/Testimonials";
import CTASection from "@/components/sections/CTASection";
import Footer from "@/components/ui/Footer";

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <FeaturedProducts />
      <AboutCraft />
      <HandmadeProcess />
      <Gallery />
      <Testimonials />
      <CTASection />
      <Footer />
    </main>
  );
}
