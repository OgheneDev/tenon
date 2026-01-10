"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  Menu,
  X,
  BookOpen,
  Layers,
  Code2,
  CreditCard,
  Box,
  BarChart3,
  Webhook,
  ShieldCheck,
  Smartphone,
  Lightbulb,
  History,
  Command,
} from "lucide-react";

const sidebarItems = [
  {
    name: "Getting Started",
    icon: <BookOpen className="w-4 h-4" />,
    href: "/docs/getting-started",
  },
  {
    name: "Concepts",
    icon: <Layers className="w-4 h-4" />,
    href: "/docs/concepts",
  },
  {
    name: "API Reference",
    icon: <Code2 className="w-4 h-4" />,
    href: "/docs/api",
  },
  {
    name: "Billing & Plans",
    icon: <CreditCard className="w-4 h-4" />,
    href: "/docs/billing",
  },
  {
    name: "Feature Gating",
    icon: <Box className="w-4 h-4" />,
    href: "/docs/features",
  },
  {
    name: "Usage Metering",
    icon: <BarChart3 className="w-4 h-4" />,
    href: "/docs/usage",
  },
  {
    name: "Webhooks",
    icon: <Webhook className="w-4 h-4" />,
    href: "/docs/webhooks",
  },
  {
    name: "Security",
    icon: <ShieldCheck className="w-4 h-4" />,
    href: "/docs/security",
  },
  {
    name: "SDKs",
    icon: <Smartphone className="w-4 h-4" />,
    href: "/docs/sdks",
  },
  {
    name: "Examples",
    icon: <Lightbulb className="w-4 h-4" />,
    href: "/docs/examples",
  },
  {
    name: "Changelog",
    icon: <History className="w-4 h-4" />,
    href: "/docs/changelog",
  },
];

// Ensure the component name is capitalized and exported as default
export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-transperant text-white flex flex-col font-sans">
      {/* Header */}
      <header className="h-16 border-b border-neutral-800 bg-black/80 backdrop-blur-md sticky top-0 z-60 px-4 md:px-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 bg-emerald-500 rounded-lg flex items-center justify-center">
              <div className="w-3.5 h-3.5 bg-black rounded-sm" />
            </div>
            <span className="font-bold text-lg tracking-tight">Tenon Docs</span>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
          >
            {isMobileOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <div className="flex flex-1 max-w-400 w-full mx-auto relative">
        {/* Desktop Sidebar / Mobile Drawer */}
        <aside
          className={`
          fixed inset-y-0 left-0 z-50 w-72 bg-black border-r border-neutral-900 pt-20 pb-10 px-6
          transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:pt-10
          ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
        `}
        >
          <nav className="space-y-1">
            {sidebarItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-xl text-sm transition-all ${
                    isActive
                      ? "bg-emerald-500/10 text-emerald-400 font-semibold"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  {item.icon}
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Dynamic Page Content */}
        <main className="flex-1 min-w-0 p-6 md:p-12 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
