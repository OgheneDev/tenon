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
          Sync your application state with Stripe payment events and billing
          lifecycle changes.
        </p>
      </header>

      {/* Overview Section */}
      <section id="overview" className="scroll-mt-24">
        <h2 className="text-2xl font-bold text-white mb-4">Overview</h2>
        <p className="text-neutral-400 leading-relaxed">
          Tenon uses webhooks to ensure your local database stays in sync with
          Stripe. When a payment fails, a subscription renews, or a trial ends,
          Stripe sends an HTTP <code className="text-emerald-400">POST</code>{" "}
          request to your webhook endpoint.
        </p>
        <div className="mt-6 p-4 bg-neutral-900 border border-neutral-800 rounded-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] text-neutral-500 uppercase font-bold block mb-1">
              Endpoint URL
            </span>
            <code className="text-emerald-500 font-mono">
              https://api.tenon.dev/v1/stripe/webhook
            </code>
          </div>
          <div className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded text-emerald-500 text-xs font-bold">
            POST ONLY
          </div>
        </div>
      </section>

      {/* Signature Verification */}
      <section id="signature-verification" className="scroll-mt-24 space-y-4">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-6 h-6 text-emerald-500" />
          <h2 className="text-2xl font-bold text-white">
            Signature Verification
          </h2>
        </div>
        <p className="text-neutral-400">
          To prevent spoofing, our{" "}
          <code className="text-neutral-300">StripeWebhookController</code>{" "}
          requires the{" "}
          <code className="text-neutral-300">stripe-signature</code> header. We
          use the raw request body to verify the HMAC signature.
        </p>

        <div className="bg-black border border-neutral-800 rounded-xl p-6 font-mono text-sm leading-relaxed text-neutral-400">
          <p className="text-neutral-600 mb-2">
            // Server-side verification logic
          </p>
          <p>
            const event ={" "}
            <span className="text-emerald-500">
              stripe.webhooks.constructEvent
            </span>
            (
          </p>
          <p className="pl-4">
            req.<span className="text-blue-400">rawBody</span>,
          </p>
          <p className="pl-4">
            req.headers[
            <span className="text-orange-300">'stripe-signature'</span>],
          </p>
          <p className="pl-4">process.env.STRIPE_WEBHOOK_SECRET</p>
          <p>);</p>
        </div>
      </section>

      {/* Stripe Events Table */}
      <section id="stripe-events" className="scroll-mt-24">
        <h2 className="text-2xl font-bold text-white mb-6">
          Supported Stripe Events
        </h2>
        <div className="overflow-hidden border border-neutral-800 rounded-xl">
          <table className="w-full text-left text-sm">
            <thead className="bg-neutral-900 text-neutral-400 text-[11px] uppercase tracking-wider">
              <tr>
                <th className="p-4 font-bold">Stripe Event</th>
                <th className="p-4 font-bold">Internal Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-900 text-neutral-300">
              <tr>
                <td className="p-4 font-mono text-emerald-400 text-xs">
                  customer.subscription.deleted
                </td>
                <td className="p-4">
                  Sets status to{" "}
                  <code className="text-xs bg-black px-1 rounded">
                    canceled
                  </code>{" "}
                  in DB
                </td>
              </tr>
              <tr>
                <td className="p-4 font-mono text-emerald-400 text-xs">
                  invoice.payment_succeeded
                </td>
                <td className="p-4">
                  Updates{" "}
                  <code className="text-xs bg-black px-1 rounded">
                    currentPeriodEnd
                  </code>
                  ; resets local usage
                </td>
              </tr>
              <tr>
                <td className="p-4 font-mono text-emerald-400 text-xs">
                  invoice.payment_failed
                </td>
                <td className="p-4">
                  Triggers{" "}
                  <code className="text-xs bg-rose-900/40 text-rose-400 px-1 rounded">
                    past_due
                  </code>{" "}
                  state via State Machine
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Failure & Retry Handling */}
      <section
        id="retry-behavior"
        className="scroll-mt-24 grid md:grid-cols-2 gap-6"
      >
        <div className="p-6 bg-neutral-900/50 border border-neutral-800 rounded-2xl">
          <div className="flex items-center gap-2 mb-4 text-blue-400">
            <RefreshCcw className="w-5 h-5" />
            <h3 className="font-bold">Retry Behavior</h3>
          </div>
          <p className="text-sm text-neutral-400 leading-relaxed">
            Stripe will retry delivery with exponential backoff for up to 3
            days. Your endpoint should return a{" "}
            <code className="text-emerald-500 font-bold">2xx</code> status
            quickly to acknowledge receipt before processing heavy logic.
          </p>
        </div>

        <div className="p-6 bg-neutral-900/50 border border-neutral-800 rounded-2xl">
          <div className="flex items-center gap-2 mb-4 text-rose-400">
            <AlertTriangle className="w-5 h-5" />
            <h3 className="font-bold">Failure Handling</h3>
          </div>
          <p className="text-sm text-neutral-400 leading-relaxed">
            Unsuccessful webhooks are recorded in the{" "}
            <code className="text-neutral-300">auditLogs</code> table with a{" "}
            <code className="text-rose-400">critical</code> severity. We
            recommend monitoring for repeated{" "}
            <code className="text-rose-400">400 Bad Request</code> errors which
            indicate invalid signatures.
          </p>
        </div>
      </section>

      {/* Testing Section */}
      <section
        id="testing"
        className="scroll-mt-24 border-t border-neutral-900 pt-10"
      >
        <h2 className="text-2xl font-bold text-white mb-4">Local Testing</h2>
        <p className="text-neutral-400 mb-6">
          Use the Stripe CLI to trigger webhook events during local development:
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
