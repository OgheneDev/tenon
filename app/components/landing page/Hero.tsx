import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

const stats = [
  { value: "Multi-tenant", label: "Support for orgs & users" },
  { value: "Feature Gating", label: "Control access per plan" },
  { value: "Metered Usage", label: "Track API calls & events" },
  { value: "Subscription Ready", label: "Stripe-integrated billing" },
];

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs font-medium mb-8 animate-fade-in">
          <Sparkles className="w-3 h-3" />
          <span>Trusted by 500+ SaaS companies</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-linear-to-b from-white to-neutral-400">
          SaaS Billing & Feature Control <br />
          <span className="text-emerald-500">APIs for Developers</span>
        </h1>

        <p className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Stop reinventing billing. Tenon provides multi-tenant subscriptions,
          usage metering, rate limits, and feature gating so your backend
          handles billing, and you focus on building your product.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
          <Link href={"/signup"}>
            <button className="bg-emerald-500 w-full justify-center font-semibold cursor-pointer text-black px-8 py-4 rounded-xl hover:bg-emerald-400 transition-all  flex items-center text-sm gap-2 group shadow-lg shadow-emerald-500/20">
              Get Started
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
          <Link href={"/docs"}>
            <button className="bg-neutral-900 w-full text-center font-semibold border cursor-pointer border-neutral-800 text-white px-8 py-4 rounded-xl hover:border-neutral-600 transition-all text-sm">
              View Documentation
            </button>
          </Link>
        </div>

        {/* Code Terminal */}
        <div className="relative max-w-3xl mx-auto group">
          <div className="absolute -inset-1 bg-grlinear-to-r from-emerald-500 to-cyan-500 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
          <div className="relative bg-[#0a0a0a] border border-neutral-800 rounded-xl overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-800 bg-neutral-900/50">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
              </div>
              <div className="text-[10px] uppercase tracking-widest text-neutral-300 font-mono">
                middleware.ts
              </div>
            </div>
            <div className="p-6 text-left font-mono text-sm leading-relaxed overflow-x-auto">
              <div className="text-neutral-300 mb-2">
                // Check feature entitlement
              </div>
              <div>
                <span className="text-emerald-400">const</span>{" "}
                <span className="text-blue-400">userAccess</span> ={" "}
                <span className="text-emerald-400">await</span> tenon.
                <span className="text-yellow-200">check</span>({`{`}
              </div>
              <div className="pl-4">
                userId: <span className="text-orange-300">'user_99'</span>,
              </div>
              <div className="pl-4">
                feature: <span className="text-orange-300">'ai_credits'</span>
              </div>
              <div>{`}`});</div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 border-t border-neutral-900 pt-12">
          {stats.map((s, i) => (
            <div key={i} className="flex flex-col items-center">
              <span className="text-2xl font-bold text-white mb-1">
                {s.value}
              </span>
              <span className="text-xs uppercase tracking-widest text-neutral-300">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
