"use client";

import React from "react";
import { Sparkles, Bug, Zap, GitBranch, ArrowUpRight } from "lucide-react";

export default function ChangelogPage() {
  const updates = [
    {
      version: "1.2.0",
      date: "January 2026",
      title: "The Security Hardening Update",
      description:
        "Major improvements to tenant isolation and automated threat detection.",
      tags: ["Security", "Core"],
      changes: [
        {
          type: "feature",
          text: "Introduced SecurityMonitoringService for brute-force detection.",
        },
        {
          type: "feature",
          text: "Added tokenVersion rotation on global logout.",
        },
        {
          type: "improvement",
          text: "Optimized Drizzle relational queries for 15% faster tenant resolution.",
        },
        {
          type: "fix",
          text: "Resolved race condition in Stripe webhook signature verification.",
        },
      ],
    },
    {
      version: "1.1.0",
      date: "December 2025",
      title: "Metered Billing & Usage Aggregates",
      description:
        "Full support for reporting usage-based events directly to Stripe.",
      tags: ["Billing", "Redis"],
      changes: [
        {
          type: "feature",
          text: "New usageAggregates table with daily/monthly reset logic.",
        },
        {
          type: "feature",
          text: "Redis-backed rate limiting for Pro-tier organizations.",
        },
        {
          type: "improvement",
          text: "Expanded audit_logs to include resourceType and resourceId.",
        },
      ],
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-16 pb-24">
      <header className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs font-bold">
          <GitBranch className="w-3 h-3" />
          Product Updates
        </div>
        <h1 className="text-5xl font-extrabold text-white tracking-tighter">
          Changelog
        </h1>
        <p className="text-xl text-neutral-400 leading-relaxed">
          New features, improvements, and bug fixes for the Tenon platform.
        </p>
      </header>

      <div className="space-y-20 relative">
        {/* Vertical Line */}
        <div className="absolute left-0 top-2 bottom-0 w-px bg-neutral-800 ml-4.5 md:ml-0" />

        {updates.map((release) => (
          <article key={release.version} className="relative pl-12 md:pl-0">
            {/* Timeline Dot */}
            <div className="absolute left-0 top-2 w-9 h-9 -ml-4.5 md:-ml-4.5 bg-black border-2 border-neutral-800 rounded-full flex items-center justify-center z-10">
              <div className="w-2 h-2 bg-emerald-500 rounded-full" />
            </div>

            <div className="md:grid md:grid-cols-[180px_1fr] gap-8">
              {/* Date/Version Sidebar */}
              <div className="mb-4 md:mb-0">
                <time className="text-sm font-bold text-neutral-500 block mb-1">
                  {release.date}
                </time>
                <span className="text-xs font-mono px-2 py-0.5 bg-neutral-900 border border-neutral-800 text-neutral-300 rounded">
                  v{release.version}
                </span>
              </div>

              {/* Content */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-3 group flex items-center gap-2">
                    {release.title}
                    <ArrowUpRight className="w-4 h-4 text-neutral-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h2>
                  <p className="text-neutral-400 leading-relaxed">
                    {release.description}
                  </p>
                </div>

                <div className="flex gap-2">
                  {release.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest px-2 py-1 bg-neutral-900 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="space-y-4">
                  {release.changes.map((change, idx) => (
                    <div key={idx} className="flex gap-3 text-sm">
                      {change.type === "feature" && (
                        <Sparkles className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      )}
                      {change.type === "improvement" && (
                        <Zap className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                      )}
                      {change.type === "fix" && (
                        <Bug className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      )}
                      <span className="text-neutral-300">{change.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <footer className="pt-16 border-t border-neutral-900">
        <div className="bg-linear-to-b from-neutral-900/50 to-transparent p-8 rounded-3xl border border-neutral-800 text-center">
          <h3 className="text-lg font-bold text-white mb-2">
            Subscribe to updates
          </h3>
          <p className="text-sm text-neutral-500 mb-6">
            Get notified when we ship new security features or API changes.
          </p>
          <div className="flex max-w-sm mx-auto gap-2">
            <input
              type="email"
              placeholder="email@example.com"
              className="flex-1 bg-black border border-neutral-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors"
            />
            <button className="px-4 py-2 bg-white text-black text-sm font-bold rounded-lg hover:bg-neutral-200 transition-colors">
              Join
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
