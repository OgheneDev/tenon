import { Key, Copy, Plus, RefreshCw } from "lucide-react";

export default function DeveloperPage() {
  return (
    <div className="space-y-10">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">API Keys</h1>
          <p className="text-neutral-500">
            Use these keys to authenticate your server-side integration.
          </p>
        </div>
        <button className="bg-white text-black px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 hover:bg-neutral-200">
          <Plus className="w-4 h-4" /> Generate Secret Key
        </button>
      </header>

      <div className="grid gap-4">
        {[
          {
            name: "Production Key",
            key: "tenon_sk_live_6f2...a9d",
            date: "Jan 12, 2026",
          },
          {
            name: "Development Key",
            key: "tenon_sk_test_1b4...2c1",
            date: "Jan 08, 2026",
          },
        ].map((k) => (
          <div
            key={k.name}
            className="p-6 bg-neutral-900/20 border border-neutral-800 rounded-2xl flex items-center justify-between group"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-black rounded-xl border border-neutral-800 text-emerald-500">
                <Key className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-white">{k.name}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <code className="text-xs text-neutral-500 font-mono">
                    {k.key}
                  </code>
                  <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-neutral-800 rounded text-neutral-400">
                    <Copy className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-neutral-600 font-bold uppercase tracking-widest mb-1">
                Created
              </p>
              <p className="text-sm text-neutral-400">{k.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
