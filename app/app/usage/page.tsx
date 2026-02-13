import { Activity } from "lucide-react";

export default function UsagePage() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold tracking-tight">Usage</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "API Calls", val: "842,000", cap: "1M" },
          { label: "Auth Events", val: "12,402", cap: "50k" },
          { label: "Storage", val: "4.2 GB", cap: "10GB" },
          { label: "Seats", val: "12", cap: "20" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="p-6 bg-neutral-900/40 border border-neutral-800 rounded-2xl"
          >
            <p className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-4">
              {stat.label}
            </p>
            <p className="text-2xl font-bold text-white mb-2">{stat.val}</p>
            <div className="w-full bg-neutral-800 h-1 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full w-[60%]" />
            </div>
            <p className="text-[10px] text-neutral-600 mt-2 font-mono">
              Limit: {stat.cap}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
