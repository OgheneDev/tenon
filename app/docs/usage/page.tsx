"use client";

import { History, Hash, Repeat, Activity } from "lucide-react";

export default function UsageDocs() {
  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-4xl font-extrabold text-white mb-4">
          Usage Tracking & Billing
        </h1>
        <p className="text-lg text-neutral-400">
          How Tenon tracks consumption, prevents duplicate charges, and
          calculates monthly bills.
        </p>
      </header>

      <div className="p-6 bg-rose-500/10 border border-rose-500/20 rounded-2xl flex gap-4 items-start">
        <Hash className="w-6 h-6 text-rose-500 shrink-0" />
        <div>
          <h4 className="text-rose-200 font-bold">
            Duplicate Charge Protection
          </h4>
          <p className="text-sm text-rose-200/70 leading-relaxed mt-1">
            Every usage event requires a unique identifier to prevent
            double-billing. If the system detects a duplicate request, it
            returns an error to ensure you're never charged twice for the same
            action.
          </p>
        </div>
      </div>

      <section>
        <h2 className="text-2xl font-bold text-white mb-6">Recording Usage</h2>
        <div className="bg-[#050505] border border-neutral-800 rounded-xl overflow-hidden">
          <div className="p-4 bg-neutral-900/50 flex items-center justify-between border-b border-neutral-800">
            <span className="text-xs font-mono text-emerald-500">
              POST /v1/orgs/:id/usage
            </span>
            <span className="text-xs text-neutral-500">Report consumption</span>
          </div>
          <pre className="p-6 text-sm text-neutral-400 leading-relaxed">
            {`{
  "eventType": "api_call",     // What type of usage
  "quantity": 1,              // How many units consumed
  "idempotencyKey": "unique-uuid-or-hash"  // Prevents duplicates
}`}
          </pre>
        </div>
      </section>

      <section id="aggregation">
        <h2 className="text-2xl font-bold text-white mb-4">
          Billing & Reporting
        </h2>
        <p className="text-neutral-400 mb-6">
          Usage data is aggregated and billed according to each organization's
          subscription plan.
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 border border-neutral-900 rounded-lg">
            <h5 className="font-bold text-xs mb-2 uppercase tracking-widest text-white">
              Real-time Aggregation
            </h5>
            <p className="text-xs text-neutral-500">
              Usage is summed by event type and time period, providing instant
              visibility into consumption patterns.
            </p>
          </div>
          <div className="p-4 border border-neutral-900 rounded-lg">
            <h5 className="text-white font-bold text-xs mb-2 uppercase tracking-widest">
              Smart Billing
            </h5>
            <p className="text-xs text-neutral-500">
              Only metered plans are billed based on usage. Free and flat-rate
              plans track consumption but don't generate additional charges.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
