"use client";

import Link from "next/link";
import { Terminal, CheckCircle2, ArrowRight, Copy, Info } from "lucide-react";

export default function GettingStarted() {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <div className="mb-10">
        <div className="text-emerald-500 text-sm font-bold uppercase tracking-widest mb-2">
          Guide
        </div>
        <h1 className="text-4xl font-extrabold text-white mb-4 tracking-tight">
          First API Call
        </h1>
        <p className="text-lg text-neutral-400">
          This guide walks you through making your first authenticated request
          to the Tenon API using your organization context.
        </p>
      </div>

      {/* Objectives */}
      <div className="bg-neutral-900/30 border border-neutral-800 rounded-2xl p-6 mb-12">
        <h3 className="text-white font-bold mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-500" /> By the end, you
          will:
        </h3>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            "Generate an API key",
            "Authenticate a request",
            "Verify organization context",
            "Receive a successful response",
          ].map((item, i) => (
            <li
              key={i}
              className="text-neutral-400 text-sm flex items-center gap-2"
            >
              <div className="w-1 h-1 rounded-full bg-emerald-500" /> {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Prerequisites */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">Prerequisites</h2>
        <p className="text-neutral-400 mb-6">
          Before you begin, ensure you have completed the following:
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <Link
            href="/signup"
            className="p-4 bg-neutral-900 border border-neutral-800 rounded-xl hover:border-emerald-500 transition-colors group"
          >
            <div className="text-white font-bold mb-1 group-hover:text-emerald-500">
              Create Account
            </div>
            <div className="text-xs text-neutral-500">
              Register your user and organization profile.
            </div>
          </Link>
          <div className="p-4 bg-neutral-900 border border-neutral-800 rounded-xl">
            <div className="text-white font-bold mb-1">Generate API Key</div>
            <div className="text-xs text-neutral-500">
              Available in your Developer Dashboard settings.
            </div>
          </div>
        </div>
      </section>

      {/* Authentication Model */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-4">
          Authentication model
        </h2>
        <p className="text-neutral-400 mb-6 leading-relaxed">
          Tenon uses API key–based authentication. Our backend utilizes{" "}
          <code className="text-emerald-400 bg-emerald-500/10 px-1 rounded text-sm">
            tenantMiddleware
          </code>{" "}
          to ensure every key is scoped to exactly one organization.
        </p>

        <div className="space-y-4">
          <div className="flex gap-4 p-4 bg-blue-500/5 border border-blue-500/20 rounded-xl">
            <Info className="w-5 h-5 text-blue-400 shrink-0" />
            <p className="text-sm text-blue-200/80">
              API keys are <strong>write-only</strong>. The{" "}
              <code className="text-blue-300">rawKey</code> is only shown once
              during the{" "}
              <code className="text-blue-300">ApiKeyController.create</code>{" "}
              execution.
            </p>
          </div>
        </div>
      </section>

      {/* Code Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">
          Your first request
        </h2>
        <p className="text-neutral-400 mb-6">
          Execute a read-only request to verify that your{" "}
          <code className="text-neutral-300">sk_test</code> key is correctly
          resolving to your organization.
        </p>

        {/* Terminal Window */}
        <div className="bg-[#0d0d0d] border border-neutral-800 rounded-xl overflow-hidden shadow-2xl">
          <div className="flex items-center justify-between px-4 py-2 border-b border-neutral-800 bg-neutral-900/50">
            <span className="text-[10px] text-neutral-500 font-mono">cURL</span>
            <button
              onClick={() =>
                copyToClipboard("curl https://api.tenon.dev/v1/orgs/me")
              }
              className="text-neutral-500 hover:text-white transition-colors"
            >
              <Copy className="w-4 h-4" />
            </button>
          </div>
          <div className="p-6 font-mono text-sm leading-relaxed overflow-x-auto">
            <div className="flex gap-4">
              <span className="text-emerald-500">curl</span>
              <span className="text-white">
                https://api.tenon.dev/v1/orgs/me \
              </span>
            </div>
            <div className="pl-4 text-white">
              -H{" "}
              <span className="text-orange-300">
                "Authorization: Bearer sk_test_123456"
              </span>{" "}
              \
            </div>
            <div className="pl-4 text-white">
              -H{" "}
              <span className="text-orange-300">
                "Content-Type: application/json"
              </span>
            </div>
          </div>
        </div>

        {/* Response Window */}
        <div className="mt-6 bg-[#0d0d0d] border border-neutral-800 rounded-xl overflow-hidden">
          <div className="px-4 py-2 border-b border-neutral-800 bg-neutral-900/50">
            <span className="text-[10px] text-emerald-500 font-mono tracking-widest">
              200 OK
            </span>
          </div>
          <div className="p-6 font-mono text-sm text-neutral-400">
            <pre>
              {`{
  "id": "org_7f91c",
  "name": "Acme Inc",
  "createdAt": "2026-01-08T12:44:31.000Z",
  "plan": "free"
}`}
            </pre>
          </div>
        </div>
      </section>

      {/* Next Steps Footer */}
      <div className="border-t border-neutral-800 pt-12 mt-12 mb-20">
        <h3 className="text-xl font-bold text-white mb-6">Next Steps</h3>
        <div className="grid gap-3">
          {[
            { title: "Create a Subscription", href: "/docs/billing" },
            { title: "Check Feature Access", href: "/docs/features" },
            { title: "Record Usage Events", href: "/docs/usage" },
          ].map((step) => (
            <Link
              key={step.title}
              href={step.href}
              className="flex items-center justify-between p-4 bg-neutral-900/50 border border-neutral-800 rounded-xl hover:bg-neutral-900 hover:border-neutral-600 transition-all group"
            >
              <span className="text-neutral-300 font-medium">{step.title}</span>
              <ArrowRight className="w-4 h-4 text-neutral-600 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
