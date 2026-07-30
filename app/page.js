import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/ui/Marquee";
import Services from "@/components/Services";
import About from "@/components/About";
import Portfolio from "@/components/Portfolio";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black selection:bg-[#FFE600] selection:text-black">
      {/* Sticky Brutalist Navigation Header */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Continuous Scrolling Text Marquee Strip */}
      <Marquee
        items={[
          "TAP WATER AGENCY",
          "DESIGN, STRAIGHT FROM THE SOURCE",
          "UI/UX DESIGN",
          "WEB DEVELOPMENT",
          "BRAND IDENTITY",
          "NO DILUTION",
          "100% UNFILTERED CREATIVITY",
        ]}
        speed={30}
      />

      {/* Services Section */}
      <Services />

      {/* About Section */}
      <About />

      {/* Portfolio Section */}
      <Portfolio />

      {/* Contact Section */}
      <Contact />

      {/* Footer */}
      <Footer />
    </main>
  );
}
