import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/sections/Hero";
import Products from "@/components/sections/Products";
import TrustBanner from "@/components/sections/TrustBanner";
import Spectrum from "@/components/sections/Spectrum";
import Platform from "@/components/sections/Platform";
import AI from "@/components/sections/AI";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <Products />
        <TrustBanner />
        <Spectrum />
        <Platform />
        <AI />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </>
  );
}