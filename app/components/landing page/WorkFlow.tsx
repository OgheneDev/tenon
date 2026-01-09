import { Database, Code, Terminal, Lock, ChevronRight } from "lucide-react";

const steps = [
  {
    title: "Sign Up & Create Org",
    icon: <Database />,
    desc: "Start your organization and get API keys",
  },
  {
    title: "Define Plans & Features",
    icon: <Code />,
    desc: "Set pricing tiers and attach features to plans",
  },
  {
    title: "Integrate APIs",
    icon: <Terminal />,
    desc: "Check features and record usage in your SaaS backend",
  },
  {
    title: "Monitor & Scale",
    icon: <Lock />,
    desc: "Track usage, billing, and audit logs",
  },
];

export default function Workflow() {
  return (
    <section className="py-24 px-4 bg-neutral-950/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-4">
          Integration in 4 steps
        </h2>
        <p className="text-center text-neutral-500 mb-16 max-w-2xl mx-auto">
          Set up billing, feature gating, and usage tracking in under 10
          minutes.
        </p>

        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <div
              key={i}
              className="relative p-6 cursor-pointer bg-neutral-900/50 border border-neutral-800 rounded-2xl hover:border-emerald-500/50 transition-colors group"
            >
              <div className="w-10 h-10 bg-emerald-500/10 text-emerald-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {s.icon}
              </div>
              <h4 className="font-bold mb-1 text-white">{s.title}</h4>
              <p className="text-sm text-neutral-500">{s.desc}</p>

              {i < steps.length - 1 && (
                <ChevronRight className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 text-neutral-800 transition-transform group-hover:translate-x-1" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
