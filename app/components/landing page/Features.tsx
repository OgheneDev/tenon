"use client";

import { Code, Zap, Shield, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";

const featureData = [
  {
    icon: <Code className="w-6 h-6" />,
    title: "API-First Billing",
    description:
      "Simple REST APIs for subscriptions, metering, and feature gating. Integrate in minutes.",
    stats: "99.99% uptime",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Usage Metering",
    description:
      "Track and bill for anything. From API calls to compute hours, we handle the complexity.",
    stats: "< 50ms response",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Feature Gating",
    description:
      "Control access to features based on plans. One API call to check entitlements.",
    stats: "Enterprise security",
  },
];

export default function Features() {
  const [activeFeature, setActiveFeature] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % featureData.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="features"
      className="py-24 border-y border-neutral-800 bg-neutral-950/50"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Billing shouldn't be this hard
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto">
            Enterprise-grade billing infrastructure, ready in hours.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {featureData.map((f, i) => (
            <div
              key={i}
              onMouseEnter={() => setActiveFeature(i)}
              className={`p-8 rounded-2xl border transition-all duration-500 cursor-pointer ${
                activeFeature === i
                  ? "border-emerald-500 bg-neutral-900 shadow-2xl shadow-emerald-500/10"
                  : "border-neutral-800 hover:border-neutral-700"
              }`}
            >
              <div
                className={`w-12 h-12 rounded-lg flex items-center justify-center mb-6 transition-colors ${
                  activeFeature === i
                    ? "bg-emerald-500 text-black"
                    : "bg-neutral-800 text-emerald-500"
                }`}
              >
                {f.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{f.title}</h3>
              <p className="text-neutral-400 text-sm leading-relaxed mb-6">
                {f.description}
              </p>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-xs font-mono text-neutral-500">
                  {f.stats}
                </span>
                <ChevronRight
                  className={`w-4 h-4 ${
                    activeFeature === i
                      ? "text-emerald-500"
                      : "text-neutral-700"
                  }`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
