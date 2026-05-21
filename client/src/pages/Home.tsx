import Collections from "@/components/Collections";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import Navigation from "@/components/Navigation";
import Testimonials from "@/components/Testimonials";

/**
 * Home Page - Arteum Art Gallery Landing
 *
 * Design Philosophy: Elegant, sophisticated art gallery experience
 * - Arteum theme with cream background, black accents, red highlights
 * - Typography: Playfair Display (display), EB Garamond (quotes), DM Sans (body)
 * - Floating card animations and subtle sketch textures
 * - All CTAs point to https://alwgen.com
 */
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <Hero />

      {/* Gallery Section */}
      <Gallery />

      {/* Features Strip */}
      <Features />

      {/* Collections Section */}
      <Collections />

      {/* Testimonials Section */}
      <Testimonials />

      {/* Footer */}
      <Footer />
    </div>
  );
}
