"use client";

import { useState, useEffect } from "react";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/landing page/Hero";
import Features from "./components/landing page/Features";
import Pricing from "./components/landing page/Pricing";
import Workflow from "./components/landing page/WorkFlow";
import CTA from "./components/landing page/CTA";
import Footer from "./components/layout/Footer";

export default function TenonLanding() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden selection:bg-emerald-500/30">
      {/* --- Enhanced Animated Background Layer --- */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* 1. Base Ambient Glow (Ensures some grid is always visible) */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background: `radial-gradient(circle 800px at 50% -100px, rgba(16, 185, 129, 0.05), transparent 100%)`,
          }}
        />

        {/* 2. Dynamic Mouse Spotlight */}
        <div
          className="absolute inset-0 transition-opacity duration-500 ease-out"
          style={{
            background: `radial-gradient(circle 500px at ${mousePosition.x}px ${mousePosition.y}px, rgba(16, 185, 129, 0.15), transparent 80%)`,
          }}
        />

        {/* 3. High-Visibility Grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
            maskImage: `radial-gradient(ellipse 80% 80% at 50% 0%, #000 70%, transparent 100%)`,
            WebkitMaskImage: `radial-gradient(ellipse 80% 80% at 50% 0%, #000 70%, transparent 100%)`,
          }}
        />
      </div>

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <Features />
          <Workflow />
          <Pricing />
          <CTA />
        </main>
        <Footer />
      </div>
    </div>
  );
}
