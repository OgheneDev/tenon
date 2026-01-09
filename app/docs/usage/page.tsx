"use client";

import { History, Hash, Repeat, Activity } from "lucide-react";

export default function UsageDocs() {
  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-4xl font-extrabold text-white mb-4">
          Usage Metering
        </h1>
        <p className="text-lg text-neutral-400">
          Recording events, managing idempotency, and summary aggregation.
        </p>
      </header>

      <div className="p-6 bg-rose-500/10 border border-rose-500/20 rounded-2xl flex gap-4 items-start">
        <Hash className="w-6 h-6 text-rose-500 shrink-0" />
        <div>
          <h4 className="text-rose-200 font-bold">Strict Idempotency</h4>
          <p className="text-sm text-rose-200/70 leading-relaxed mt-1">
            Your backend requires a unique{" "}
            <code className="text-white">idempotencyKey</code>. If a duplicate
            is detected in the <code className="text-white">usageEvents</code>{" "}
            table, the service throws a{" "}
            <code className="text-white">409 Conflict</code> error.
          </p>
        </div>
      </div>

      <section>
        <h2 className="text-2xl font-bold text-white mb-6 font-mono text-sm uppercase tracking-tighter text-neutral-500">
          Request Signature
        </h2>
        <div className="bg-[#050505] border border-neutral-800 rounded-xl overflow-hidden">
          <div className="p-4 bg-neutral-900/50 flex items-center justify-between border-b border-neutral-800">
            <span className="text-xs font-mono text-emerald-500">
              POST /v1/orgs/:id/usage
            </span>
          </div>
          <pre className="p-6 text-sm text-neutral-400 leading-relaxed">
            {`{
  "eventType": "api_call",
  "quantity": 1,
  "idempotencyKey": "unique-uuid-or-hash"
}`}
          </pre>
        </div>
      </section>

      <section id="aggregation">
        <h2 className="text-2xl font-bold text-white mb-4">
          Aggregation & Summaries
        </h2>
        <p className="text-neutral-400 mb-6 italic text-sm">
          Tenon aggregates usage records on-the-fly via the{" "}
          <code className="text-emerald-500">getUsageSummary</code> service.
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 border border-neutral-900 rounded-lg">
            <h5 className="text-white font-bold text-xs mb-2 uppercase tracking-widest text-neutral-600">
              Summation
            </h5>
            <p className="text-xs text-neutral-500 italic">
              Total = ∑(quantity) per eventType within time range.
            </p>
          </div>
          <div className="p-4 border border-neutral-900 rounded-lg">
            <h5 className="text-white font-bold text-xs mb-2 uppercase tracking-widest text-neutral-600">
              Reporting
            </h5>
            <p className="text-xs text-neutral-500 italic">
              Syncs to Stripe only if{" "}
              <code className="text-emerald-500">plan.isMetered</code> is true.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
