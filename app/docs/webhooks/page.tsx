"use client";

import React from "react";
import {
  Webhook,
  ShieldCheck,
  RefreshCcw,
  AlertTriangle,
  Terminal,
} from "lucide-react";

export default function WebhooksDocs() {
  return (
    <div className="space-y-12 pb-20">
      <header>
        <h1 className="text-4xl font-extrabold text-white mb-4">Webhooks</h1>
        <p className="text-lg text-neutral-400">
          Keep your application synchronized with real-time payment events and
          subscription changes from Stripe.
        </p>
      </header>

      {/* Overview Section */}
      <section id="overview" className="scroll-mt-24">
        <h2 className="text-2xl font-bold text-white mb-4">
          How Webhooks Work
        </h2>
        <p className="text-neutral-400 leading-relaxed">
          When important events occur in Stripe—like successful payments, failed
          charges, or subscription cancellations, Stripe sends secure HTTP
          notifications to Tenon's webhook endpoint. This ensures your
          organization's subscription status and billing information are always
          up to date.
        </p>
        <div className="mt-6 p-4 bg-neutral-900 border border-neutral-800 rounded-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] text-neutral-500 uppercase font-bold block mb-1">
              Webhook Endpoint
            </span>
            <code className="text-emerald-500 font-mono">
              https://api.tenon.dev/v1/stripe/webhook
            </code>
          </div>
          <div className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded text-emerald-500 text-xs font-bold">
            SECURE POST
          </div>
        </div>
      </section>

      {/* Security */}
      <section id="signature-verification" className="scroll-mt-24 space-y-4">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-6 h-6 text-emerald-500" />
          <h2 className="text-2xl font-bold text-white">
            Security & Verification
          </h2>
        </div>
        <p className="text-neutral-400">
          Every webhook request is cryptographically signed by Stripe. Tenon
          verifies this signature to ensure the notification is genuine and
          hasn't been tampered with, protecting you from fraudulent events.
        </p>

        <div className="bg-black border border-neutral-800 rounded-xl p-6 font-mono text-sm leading-relaxed text-neutral-400">
          <p className="text-neutral-600 mb-2">
            // How Tenon verifies webhook authenticity
          </p>
          <p>1. Extract signature from Stripe's header</p>
          <p>2. Compare with calculated signature using your webhook secret</p>
          <p>3. Reject any request that doesn't match exactly</p>
          <p>4. Only process verified, legitimate events</p>
        </div>
      </section>

      {/* Event Handling */}
      <section id="stripe-events" className="scroll-mt-24">
        <h2 className="text-2xl font-bold text-white mb-6">Events We Handle</h2>
        <div className="overflow-hidden border border-neutral-800 rounded-xl">
          <table className="w-full text-left text-sm">
            <thead className="bg-neutral-900 text-neutral-400 text-[11px] uppercase tracking-wider">
              <tr>
                <th className="p-4 font-bold">Event Type</th>
                <th className="p-4 font-bold">What Happens in Tenon</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-900 text-neutral-300">
              <tr>
                <td className="p-4 font-mono text-emerald-400 text-xs">
                  Subscription Canceled
                </td>
                <td className="p-4">
                  Organization's subscription status is updated to "canceled"
                  and all premium features are disabled
                </td>
              </tr>
              <tr>
                <td className="p-4 font-mono text-emerald-400 text-xs">
                  Payment Succeeded
                </td>
                <td className="p-4">
                  Subscription period is extended, usage counters are reset, and
                  premium features remain active
                </td>
              </tr>
              <tr>
                <td className="p-4 font-mono text-emerald-400 text-xs">
                  Payment Failed
                </td>
                <td className="p-4">
                  Subscription enters "past due" state with automatic retry
                  logic; users are notified
                </td>
              </tr>
              <tr>
                <td className="p-4 font-mono text-emerald-400 text-xs">
                  Trial Ending
                </td>
                <td className="p-4">
                  Organizations are notified before trial expiration;
                  subscription transitions to paid plan
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Reliability */}
      <section
        id="retry-behavior"
        className="scroll-mt-24 grid md:grid-cols-2 gap-6"
      >
        <div className="p-6 bg-neutral-900/50 border border-neutral-800 rounded-2xl">
          <div className="flex items-center gap-2 mb-4 text-blue-400">
            <RefreshCcw className="w-5 h-5" />
            <h3 className="font-bold">Automatic Retries</h3>
          </div>
          <p className="text-sm text-neutral-400 leading-relaxed">
            If Tenon's webhook endpoint is temporarily unavailable, Stripe
            automatically retries delivery with exponential backoff for up to 3
            days. Events are never silently dropped.
          </p>
        </div>

        <div className="p-6 bg-neutral-900/50 border border-neutral-800 rounded-2xl">
          <div className="flex items-center gap-2 mb-4 text-rose-400">
            <AlertTriangle className="w-5 h-5" />
            <h3 className="font-bold">Error Handling</h3>
          </div>
          <p className="text-sm text-neutral-400 leading-relaxed">
            Failed webhook deliveries are logged for monitoring. Critical
            payment failures trigger alerts to ensure billing issues are
            addressed promptly.
          </p>
        </div>
      </section>

      {/* Testing */}
      <section
        id="testing"
        className="scroll-mt-24 border-t border-neutral-900 pt-10"
      >
        <h2 className="text-2xl font-bold text-white mb-4">
          Development & Testing
        </h2>
        <p className="text-neutral-400 mb-6">
          Test webhook handling during development using Stripe's CLI tool to
          simulate real payment events:
        </p>
        <div className="bg-[#050505] rounded-lg p-4 font-mono text-xs flex items-center justify-between group border border-neutral-800">
          <span className="text-neutral-300">
            stripe listen --forward-to localhost:3000/api/v1/stripe/webhook
          </span>
          <Terminal className="w-4 h-4 text-neutral-600 group-hover:text-emerald-500 transition-colors" />
        </div>
      </section>
    </div>
  );
}
