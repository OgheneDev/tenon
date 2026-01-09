"use client";

import {
  Network,
  GitMerge,
  Activity,
  ShieldCheck,
  Component,
} from "lucide-react";

export default function ConceptsPage() {
  return (
    <div className="space-y-16 pb-24">
      <header>
        <h1 className="text-5xl font-extrabold text-white mb-6 tracking-tighter">
          Core Concepts
        </h1>
        <p className="text-xl text-neutral-400 max-w-3xl leading-relaxed">
          Tenon is built on a{" "}
          <span className="text-emerald-500">Tenant-First</span> architecture.
          Every request, database row, and usage event is contextually bound to
          an organization.
        </p>
      </header>

      {/* 1. Organizations & Multi-Tenancy */}
      <section id="multi-tenancy" className="scroll-mt-24">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-emerald-500/10 rounded-lg">
            <Network className="w-6 h-6 text-emerald-500" />
          </div>
          <h2 className="text-3xl font-bold text-white">Multi-Tenancy</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <p className="text-neutral-400 leading-relaxed">
              Tenon uses a <strong>Logical Isolation</strong> model. Unlike
              physical isolation (separate DBs), we use a strictly enforced{" "}
              <code>organization_id</code> on every table, powered by Drizzle
              ORM's relational filters.
            </p>
            <div className="bg-neutral-900/50 p-4 rounded-xl border border-neutral-800">
              <h4 className="text-sm font-bold text-white mb-2">
                The Tenant Middleware
              </h4>
              <p className="text-xs text-neutral-500 leading-relaxed">
                Your <code>tenantMiddleware</code> resolves the API key to an
                Org ID before it ever hits your controller. This ensures that a
                developer can never accidentally query another tenant's data.
              </p>
            </div>
          </div>
          <div className="bg-[#050505] border border-neutral-800 rounded-xl p-6 font-mono text-[13px]">
            <span className="text-neutral-500">
              // Logical Isolation in Drizzle
            </span>
            <br />
            <span className="text-blue-400">await</span>{" "}
            db.select().from(subscriptions)
            <br />
            <span className="text-emerald-500">
              .where(eq(subscriptions.organizationId, req.tenant.id))
            </span>
          </div>
        </div>
      </section>

      {/* 2. The Billing State Machine */}

      <section id="state-machine" className="scroll-mt-24">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-blue-500/10 rounded-lg">
            <GitMerge className="w-6 h-6 text-blue-500" />
          </div>
          <h2 className="text-3xl font-bold text-white">
            Billing State Machine
          </h2>
        </div>

        <div className="bg-neutral-900/30 border border-neutral-800 rounded-2xl p-8">
          <p className="text-neutral-400 mb-8">
            Tenon handles the complexity of Stripe's asynchronous nature through
            a <strong>Deterministic State Machine</strong>. This ensures that
            feature access is instantly revoked or granted based on event hooks.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                status: "trialing",
                next: "active",
                trigger: "Payment Succeeded",
              },
              { status: "active", next: "past_due", trigger: "Payment Failed" },
              {
                status: "past_due",
                next: "canceled",
                trigger: "Retry Limit Hit",
              },
            ].map((transition, i) => (
              <div
                key={i}
                className="flex flex-col items-center p-4 bg-black rounded-xl border border-neutral-800"
              >
                <span className="text-[10px] font-mono text-neutral-500 mb-2 uppercase tracking-widest">
                  {transition.trigger}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-neutral-300 italic">
                    {transition.status}
                  </span>
                  <span className="text-emerald-500">→</span>
                  <span className="text-xs text-white font-bold">
                    {transition.next}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Plans & Feature Envelopes */}
      <section id="plans-and-features" className="scroll-mt-24">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-purple-500/10 rounded-lg">
            <Component className="w-6 h-6 text-purple-500" />
          </div>
          <h2 className="text-3xl font-bold text-white">
            Plans & Feature Envelopes
          </h2>
        </div>
        <p className="text-neutral-400 mb-6 leading-relaxed">
          We decouple <strong>Pricing</strong> (what they pay) from{" "}
          <strong>Entitlements</strong> (what they can do). A <code>Plan</code>{" "}
          acts as an envelope containing specific <code>FeatureLimits</code>.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="border-l-2 border-neutral-800 pl-6 space-y-2">
            <h4 className="text-white font-bold">Hard Limits</h4>
            <p className="text-sm text-neutral-500">
              Strictly enforced in the middleware. Request fails with 403
              immediately if usage exceeds limit.
            </p>
          </div>
          <div className="border-l-2 border-neutral-800 pl-6 space-y-2">
            <h4 className="text-white font-bold">Soft Limits / Metered</h4>
            <p className="text-sm text-neutral-500">
              Access remains open, but every event is reported to Stripe for
              end-of-month billing.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Audit Logs & Observability */}
      <section
        id="audit-logs"
        className="scroll-mt-24 border-t border-neutral-900 pt-16"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-amber-500/10 rounded-lg">
            <Activity className="w-6 h-6 text-amber-500" />
          </div>
          <h2 className="text-3xl font-bold text-white">
            Immutable Audit Logs
          </h2>
        </div>
        <p className="text-neutral-400 leading-relaxed mb-8 max-w-2xl">
          Every sensitive action—from subscription upgrades to feature-gate
          denials—is recorded in the <code>audit_logs</code> table. This is the
          source of truth for security compliance and billing disputes.
        </p>

        <div className="overflow-hidden bg-neutral-900/20 border border-neutral-800 rounded-xl">
          <div className="px-6 py-4 border-b border-neutral-800 flex items-center justify-between">
            <span className="text-xs font-bold text-neutral-400">
              Log Schema Snapshot
            </span>
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="p-6 font-mono text-[12px] text-neutral-500 space-y-1">
            <p>
              <span className="text-blue-400">action:</span>{" "}
              "subscription.updated"
            </p>
            <p>
              <span className="text-blue-400">severity:</span> "info" |
              "critical"
            </p>
            <p>
              <span className="text-blue-400">actor_id:</span> "user_99a12"
            </p>
            <p>
              <span className="text-blue-400">metadata:</span> &#123;
              "old_plan": "free", "new_plan": "pro" &#125;
            </p>
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <footer className="pt-10">
        <div className="bg-emerald-500/5 border border-emerald-500/20 p-8 rounded-3xl text-center">
          <h3 className="text-2xl font-bold text-white mb-2">
            Ready to implement?
          </h3>
          <p className="text-neutral-400 mb-6">
            Now that you understand the mental model, jump into the SDKs.
          </p>
          <button className="px-6 py-3 cursor-pointer bg-emerald-500 hover:bg-emerald-600 text-black font-bold rounded-xl transition-all">
            View API Reference
          </button>
        </div>
      </footer>
    </div>
  );
}
