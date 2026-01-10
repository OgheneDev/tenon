"use client";

import React from "react";
import {
  CreditCard,
  Check,
  Info,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";

export default function BillingDocs() {
  return (
    <div className="space-y-12 pb-20">
      <header>
        <h1 className="text-4xl font-extrabold text-white mb-4">
          Billing & Plans
        </h1>
        <p className="text-lg text-neutral-400">
          Deep dive into how Tenon manages organizational life cycles, Stripe
          syncing, and seat-based scaling.
        </p>
      </header>

      {/* Plans Section */}
      <section id="plans" className="scroll-mt-24">
        <h2 className="text-2xl font-bold text-white mb-6">
          Subscription Tiers
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {[
            {
              name: "Free",
              price: "$0",
              key: "free",
              desc: "Local-only. No Stripe Customer created.",
            },
            {
              name: "Pro",
              price: "$19",
              key: "pro",
              desc: "Metered usage + Webhooks enabled.",
            },
            {
              name: "Team",
              price: "$49",
              key: "team",
              desc: "RBAC + Extended Audit Logs.",
            },
            {
              name: "Enterprise",
              price: "Custom",
              key: "enterprise",
              desc: "Custom limits & SLA.",
            },
          ].map((tier) => (
            <div
              key={tier.key}
              className="p-5 bg-neutral-900/50 border border-neutral-800 rounded-2xl"
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-white">{tier.name}</h3>
                <span className="text-emerald-500 font-mono text-sm">
                  {tier.price}
                </span>
              </div>
              <p className="text-xs text-neutral-500 mb-3">{tier.desc}</p>
              <code className="text-[10px] bg-black px-2 py-1 rounded text-emerald-400 border border-emerald-500/20">
                planKey: "{tier.key}"
              </code>
            </div>
          ))}
        </div>
      </section>

      {/* Technical Deep Dives */}
      <div className="grid gap-10">
        <section id="pricing-models">
          <h3 className="text-xl font-bold text-white mb-4 italic">
            Pricing Models
          </h3>
          <p className="text-neutral-400 mb-4 leading-relaxed">
            Tenon supports two distinct billing approaches:
          </p>
          <ul className="space-y-4">
            <li className="flex gap-4">
              <div className="w-1 h-auto bg-emerald-500 rounded-full" />
              <div>
                <strong className="text-white block">
                  Flat/Local Rate (Free Tier)
                </strong>
                <p className="text-sm text-neutral-400">
                  Completely bypasses external payment processors. Ideal for
                  free tiers and internal testing—no latency or transaction
                  costs.
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <div className="w-1 h-auto bg-blue-500 rounded-full" />
              <div>
                <strong className="text-white block">
                  Metered Billing (Pro/Team)
                </strong>
                <p className="text-sm text-neutral-400">
                  Pay-per-use model that automatically tracks consumption and
                  forwards usage data to Stripe for invoicing at the end of each
                  billing cycle.
                </p>
              </div>
            </li>
          </ul>
        </section>

        <section id="trials-and-cancellations">
          <h3 className="text-xl font-bold mb-4 italic text-rose-400">
            Trials & Cancellations
          </h3>
          <div className="bg-[#0a0a0a] border border-neutral-800 rounded-xl p-6">
            <p className="text-sm text-neutral-400 mb-6">
              Flexible subscription management with support for immediate
              termination or scheduled end-of-period cancellations.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-white text-sm font-bold mb-2">
                  Proration Handling
                </h4>
                <p className="text-[13px] text-neutral-500">
                  When customers upgrade or downgrade mid-cycle, prorated
                  charges and credits are automatically calculated based on
                  actual usage.
                </p>
              </div>
              <div>
                <h4 className="text-white text-sm font-bold mb-2">
                  Cancellation Options
                </h4>
                <p className="text-[13px] text-neutral-500">
                  Choose between immediate termination or scheduling
                  cancellation for the end of the billing period—useful for
                  customer retention.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
