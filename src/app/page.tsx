"use client";
import { useState, useEffect } from "react";
import { useMouseTrail } from "@/hooks/useMouseTrail";
import CosmicBackground from "@/components/CosmicBackground";
import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AIEditorSection from "@/components/AIEditorSection";
import PortfolioSection from "@/components/PortfolioSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  const [darkMode, setDarkMode] = useState(true);

  useMouseTrail();

  useEffect(() => {
    if (darkMode) {
      document.body.classList.remove("light-mode");
      document.documentElement.classList.add("dark");
    } else {
      document.body.classList.add("light-mode");
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <>
      <LoadingScreen />
      <CosmicBackground />
      <Navbar darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)} />

      <main className="relative z-10">
        <HeroSection />

        {/* Divider glow */}
        <div className="relative h-px">
          <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-cosmic-red/20 to-transparent" />
        </div>

        <AIEditorSection />

        <div className="relative h-px">
          <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-cosmic-red/20 to-transparent" />
        </div>

        <PortfolioSection />

        <div className="relative h-px">
          <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-cosmic-red/20 to-transparent" />
        </div>

        <AboutSection />

        <div className="relative h-px">
          <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-cosmic-red/20 to-transparent" />
        </div>

        <ServicesSection />

        <div className="relative h-px">
          <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-cosmic-red/20 to-transparent" />
        </div>

        <TestimonialsSection />

        <div className="relative h-px">
          <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-cosmic-red/20 to-transparent" />
        </div>

        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
