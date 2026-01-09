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
            Your backend supports two distinct flows in{" "}
            <code className="text-emerald-500">subscription.service.ts</code>:
          </p>
          <ul className="space-y-4">
            <li className="flex gap-4">
              <div className="w-1 h-auto bg-emerald-500 rounded-full" />
              <div>
                <strong className="text-white block">
                  Flat/Local Rate (Free Tier)
                </strong>
                <p className="text-sm text-neutral-400">
                  Uses{" "}
                  <code className="text-neutral-300">
                    stripeSubscriptionId: free_local_...
                  </code>
                  . Bypasses Stripe APIs entirely to save on latency and costs.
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
                  Forwarded to Stripe via{" "}
                  <code className="text-neutral-300">createUsageRecord</code>.
                  Invoiced based on the{" "}
                  <code className="text-neutral-300">usageEvents</code> table
                  totals.
                </p>
              </div>
            </li>
          </ul>
        </section>

        <section id="trials-and-cancellations">
          <h3 className="text-xl font-bold text-white mb-4 italic text-rose-400">
            Trials & Cancellations
          </h3>
          <div className="bg-[#0a0a0a] border border-neutral-800 rounded-xl p-6">
            <p className="text-sm text-neutral-400 mb-6">
              Handled via{" "}
              <code className="text-emerald-500">
                SubscriptionController.cancel
              </code>
              . Supports immediate termination or end-of-period scheduling.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-white text-sm font-bold mb-2">
                  Proration Behavior
                </h4>
                <p className="text-[13px] text-neutral-500">
                  Stripe handles proration automatically when{" "}
                  <code className="text-neutral-300">
                    subscriptionItems.update
                  </code>{" "}
                  is called during a plan change.
                </p>
              </div>
              <div>
                <h4 className="text-white text-sm font-bold mb-2">
                  Cancellation Logic
                </h4>
                <p className="text-[13px] text-neutral-500">
                  When{" "}
                  <code className="text-neutral-300">immediately: true</code> is
                  passed, we apply the{" "}
                  <code className="text-rose-400">SUBSCRIPTION_CANCELED</code>{" "}
                  event to the state machine.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
