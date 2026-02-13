import { ArrowUpRight, Activity, Users, ShieldCheck } from "lucide-react";

export default function OverviewPage() {
  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-xs font-bold text-emerald-500 uppercase tracking-[0.2em] mb-2">
          Systems Online
        </h2>
        <h1 className="text-4xl font-extrabold tracking-tight">
          Organization Overview
        </h1>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            label: "Active Users",
            value: "1,284",
            icon: Users,
            change: "+12%",
          },
          {
            label: "API Requests",
            value: "842k",
            icon: Activity,
            change: "+5.4%",
          },
          {
            label: "Security Events",
            value: "0",
            icon: ShieldCheck,
            change: "Stable",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="p-6 bg-neutral-900/40 border border-neutral-800 rounded-2xl hover:border-emerald-500/30 transition-colors group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-black rounded-lg border border-neutral-800">
                <stat.icon className="w-5 h-5 text-neutral-400" />
              </div>
              <span className="text-xs font-mono text-emerald-500 flex items-center">
                {stat.change} <ArrowUpRight className="w-3 h-3 ml-1" />
              </span>
            </div>
            <p className="text-sm text-neutral-500 font-medium">{stat.label}</p>
            <p className="text-3xl font-bold mt-1 tracking-tighter">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Usage Preview Placeholder */}
      <div className="bg-neutral-900/20 border border-neutral-800 rounded-3xl p-8 h-100 flex items-center justify-center">
        <div className="text-center">
          <Activity className="w-12 h-12 text-neutral-800 mx-auto mb-4" />
          <p className="text-neutral-500 font-mono text-sm">
            Real-time Usage Graph coming soon...
          </p>
        </div>
      </div>
    </div>
  );
}
