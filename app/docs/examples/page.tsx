"use client";

import React from "react";
import { Code, Zap, Users, CreditCard, ShieldCheck, Copy } from "lucide-react";

export default function ExamplesPage() {
  return (
    <div className="space-y-16 pb-24">
      <header>
        <h1 className="text-5xl font-extrabold text-white mb-6 tracking-tighter">
          Implementation Examples
        </h1>
        <p className="text-xl text-neutral-400 max-w-3xl leading-relaxed">
          Copy-pasteable patterns for integrating Tenon into your Express,
          Drizzle, and Stripe stack.
        </p>
      </header>

      {/* 1. Feature Gating Middleware */}

      <section id="feature-gating" className="scroll-mt-24">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-emerald-500/10 rounded-lg">
            <ShieldCheck className="w-6 h-6 text-emerald-500" />
          </div>
          <h2 className="text-3xl font-bold text-white">
            Feature Gating Middleware
          </h2>
        </div>

        <p className="text-neutral-400 mb-6">
          Protect your routes by checking the{" "}
          <code className="text-emerald-400">planFeatures</code> table against
          the organization's current <code>usageAggregates</code>.
        </p>

        <div className="bg-[#050505] border border-neutral-800 rounded-xl overflow-hidden">
          <div className="px-4 py-2 border-b border-neutral-800 bg-neutral-900/50 flex justify-between items-center text-[11px] text-neutral-500 font-mono">
            <span>middleware/featureGate.ts</span>
            <span className="flex items-center gap-1">
              <Copy className="w-3 h-3" /> Copy
            </span>
          </div>
          <pre className="p-6 text-[13px] leading-relaxed text-blue-300 font-mono overflow-x-auto">
            {`// Usage in Router
router.post("/v1/audit-logs/export", 
  requireFeature("audit_logs"), // Boolean check
  async (req, res) => { ... }
);

router.post("/v1/ai/generate", 
  requireFeature("ai_tokens", "token_usage"), // Metered check
  async (req, res) => { ... }
);`}
          </pre>
        </div>
      </section>

      {/* 2. SaaS Auth & Org Creation */}
      <section id="saas-auth" className="scroll-mt-24">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-blue-500/10 rounded-lg">
            <Users className="w-6 h-6 text-blue-500" />
          </div>
          <h2 className="text-3xl font-bold text-white">
            SaaS Auth & Onboarding
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <p className="text-neutral-400">
              When a user registers, Tenon handles the atomic creation of the{" "}
              <strong>User</strong>, <strong>Organization</strong>, and{" "}
              <strong>Default Subscription</strong>.
            </p>
            <div className="p-4 bg-neutral-900/50 border border-neutral-800 rounded-xl">
              <h4 className="text-sm font-bold text-white mb-2">
                Atomic Transactions
              </h4>
              <p className="text-xs text-neutral-500">
                We use Drizzle's <code>db.transaction</code> to ensure if the
                membership creation fails, the user and organization rows are
                rolled back.
              </p>
            </div>
          </div>
          <div className="bg-black border border-neutral-800 rounded-xl p-6 font-mono text-[12px]">
            <p className="text-emerald-500">
              // Result of AuthController.register
            </p>
            <p className="text-neutral-400">{`{`}</p>
            <p className="pl-4 text-neutral-400">"accessToken": "...",</p>
            <p className="pl-4 text-neutral-400">"organization": {"{"}</p>
            <p className="pl-8 text-neutral-400">
              "id": 45, "slug": "acme-corp"
            </p>
            <p className="pl-4 text-neutral-400">{"}"},</p>
            <p className="pl-4 text-neutral-400">"role": "owner"</p>
            <p className="text-neutral-400">{`}`}</p>
          </div>
        </div>
      </section>

      {/* 3. Usage-Based Billing */}

      <section id="usage-billing" className="scroll-mt-24">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-amber-500/10 rounded-lg">
            <Zap className="w-6 h-6 text-amber-500" />
          </div>
          <h2 className="text-3xl font-bold text-white">
            Usage-Based Reporting
          </h2>
        </div>

        <p className="text-neutral-400 mb-6">
          For plans with <strong>Metered Features</strong>, use the reporting
          service to sync usage to Stripe in the background.
        </p>

        <div className="bg-[#0a0a0a] border border-neutral-800 rounded-2xl p-8">
          <div className="flex gap-6 items-start">
            <div className="hidden md:block bg-neutral-900 p-3 rounded-full border border-neutral-800">
              <CreditCard className="w-6 h-6 text-neutral-400" />
            </div>
            <div className="space-y-4">
              <h4 className="text-white font-bold">Background Sync Pattern</h4>
              <p className="text-sm text-neutral-500 leading-relaxed">
                Don't block the user request. Record the usage locally first for
                sub-10ms latency, then use a background worker to call{" "}
                <code>stripe.subscriptionItems.createUsageRecord</code>.
              </p>
              <code className="block p-3 bg-black rounded text-xs text-emerald-500 border border-emerald-500/20">
                await usageService.recordUsage(orgId, "api_requests", 1);
              </code>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Seat Management (RBAC) */}
      <section
        id="seat-management"
        className="scroll-mt-24 border-t border-neutral-900 pt-16"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-purple-500/10 rounded-lg">
            <Code className="w-6 h-6 text-purple-500" />
          </div>
          <h2 className="text-3xl font-bold text-white">Seat Management</h2>
        </div>
        <div className="bg-neutral-900/20 border border-neutral-800 rounded-2xl p-6">
          <p className="text-neutral-400 text-sm mb-6">
            Calculate available seats by comparing <code>memberships</code>{" "}
            table count against the <code>planFeatures</code> limit for the
            "seats" key.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-black border border-neutral-800 rounded-lg">
              <span className="text-[10px] text-neutral-600 font-bold uppercase tracking-widest">
                Available Seats
              </span>
              <p className="text-2xl font-bold text-white">12 / 20</p>
            </div>
            <div className="p-4 bg-black border border-neutral-800 rounded-lg">
              <span className="text-[10px] text-neutral-600 font-bold uppercase tracking-widest">
                Logic
              </span>
              <p className="text-xs text-neutral-400 italic mt-1">
                req.plan.seats - org.memberCount
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <footer className="pt-20 text-center">
        <p className="text-neutral-500 mb-4 font-mono text-sm">
          Missing a specific scenario?
        </p>
        <button className="px-8 py-3 cursor-pointer bg-white text-black font-bold rounded-full hover:bg-neutral-200 transition-colors">
          Request an Example
        </button>
      </footer>
    </div>
  );
}
