"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

export default function Background() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {/* 1. Dynamic Mouse Spotlight */}
      <div
        className="absolute inset-0 transition-opacity duration-500 ease-out"
        style={{
          background: `radial-gradient(circle 500px at ${mousePosition.x}px ${
            mousePosition.y
          }px, rgba(16, 185, 129, ${
            isHome ? "0.15" : "0.05"
          }), transparent 80%)`,
        }}
      />

      {/* 2. High-Visibility Grid */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          opacity: isHome ? 1 : 0.4, // Dim the grid on subpages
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
  );
}
