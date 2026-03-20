"use client";

import { useState } from "react";
import { Menu, X, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-100 border-b border-white/5 bg-black/60 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform">
            <div className="w-4 h-4 bg-black rounded-sm" />
          </div>
          <span className="text-xl font-bold tracking-tight">Tenon</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {["Features", "Pricing", "Docs"].map((item) => (
            <Link
              key={item}
              href={
                item === "Features" || item === "Pricing"
                  ? `#${item.toLowerCase()}`
                  : `/${item.toLowerCase()}`
              }
              className="text-sm text-neutral-300 hover:text-emerald-400 transition-colors"
            >
              {item}
            </Link>
          ))}
          <div className="h-4 w-px bg-neutral-800" />
          <Link href={"/login"}>
            <button className="text-sm cursor-pointer hover:text-emerald-400 transition-colors">
              Login
            </button>
          </Link>
          <Link href={"/signup"}>
            <button className="bg-neutral-600 cursor-pointer text-white px-6 py-2 rounded-lg text-sm  hover:bg-emerald-500 transition-colors flex items-center gap-1">
              Get Started <ChevronRight className="w-4 h-4" />
            </button>
          </Link>
        </div>

        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-16 w-full z-200 bg-black border-b border-neutral-800 p-4 space-y-5 animate-in slide-in-from-top duration-300">
          {["Features", "Pricing", "Docs"].map((item) => (
            <a
              key={item}
              href={
                item === "Features" || item === "Pricing"
                  ? `#${item.toLowerCase()}`
                  : `/${item.toLowerCase()}`
              }
              className="block text-lg text-neutral-400"
            >
              {item}
            </a>
          ))}
          <Link href={"/signup"}>
            <button className="w-full bg-emerald-500 text-black py-3 rounded-xl font-medium">
              Get Started
            </button>
          </Link>
        </div>
      )}
    </nav>
  );
}
