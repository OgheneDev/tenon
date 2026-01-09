"use client";

import React from "react";
import {
  Terminal,
  Code2,
  Cpu,
  Globe,
  Layers,
  Copy,
  ChevronRight,
} from "lucide-react";

export default function SDKDocs() {
  return (
    <div className="space-y-16 pb-24">
      <header>
        <h1 className="text-5xl font-extrabold text-white mb-6 tracking-tighter">
          SDKs & Libraries
        </h1>
        <p className="text-xl text-neutral-400 max-w-3xl leading-relaxed">
          Integrate Tenon into your stack with our official libraries. Designed
          for <span className="text-emerald-500">type-safety</span>, automatic
          retries, and local caching.
        </p>
      </header>

      {/* Language Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          {
            name: "Node.js",
            version: "v1.2.0",
            status: "Stable",
            icon: <Code2 className="text-emerald-500" />,
            lang: "typescript",
          },
          {
            name: "Python",
            version: "v0.8.0",
            status: "Beta",
            icon: <Cpu className="text-blue-400" />,
            lang: "python",
          },
          {
            name: "Go",
            version: "Planned",
            status: "Waitlist",
            icon: <Globe className="text-cyan-400" />,
            lang: "go",
          },
          {
            name: "REST API",
            version: "v1",
            status: "Live",
            icon: <Terminal className="text-orange-400" />,
            lang: "json",
          },
        ].map((sdk) => (
          <div
            key={sdk.name}
            className="group p-6 bg-neutral-900/50 border border-neutral-800 rounded-2xl hover:border-emerald-500/50 transition-all cursor-pointer"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-black rounded-lg border border-neutral-800 group-hover:border-emerald-500/20">
                {sdk.icon}
              </div>
              <span
                className={`text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest ${
                  sdk.status === "Stable"
                    ? "bg-emerald-500/10 text-emerald-500"
                    : "bg-neutral-800 text-neutral-500"
                }`}
              >
                {sdk.status}
              </span>
            </div>
            <h3 className="text-xl font-bold text-white mb-1">{sdk.name}</h3>
            <p className="text-sm text-neutral-500 mb-4">{sdk.version}</p>
            <div className="flex items-center text-xs text-emerald-500 font-bold opacity-0 group-hover:opacity-100 transition-opacity">
              View Documentation <ChevronRight className="w-4 h-4 ml-1" />
            </div>
          </div>
        ))}
      </section>

      {/* 1. Node.js Deep Dive */}
      <section id="node" className="scroll-mt-24">
        <div className="flex items-center gap-3 mb-6">
          <Code2 className="w-8 h-8 text-emerald-500" />
          <h2 className="text-3xl font-bold text-white">
            Node.js / TypeScript
          </h2>
        </div>

        <div className="space-y-6">
          <div className="bg-black border border-neutral-800 rounded-xl overflow-hidden">
            <div className="px-4 py-2 border-b border-neutral-800 bg-neutral-900/50 flex justify-between items-center">
              <span className="text-xs font-mono text-neutral-400">
                Terminal
              </span>
              <Copy className="w-3 h-3 text-neutral-600" />
            </div>
            <pre className="p-6 text-emerald-500 font-mono text-sm">
              npm install @tenon/node
            </pre>
          </div>

          <p className="text-neutral-400 leading-relaxed">
            The Node SDK provides a singleton client instance with built-in
            support for your Express middleware and Drizzle schemas.
          </p>

          <div className="bg-[#050505] border border-neutral-800 rounded-xl p-6 font-mono text-sm leading-relaxed text-neutral-300">
            <p className="text-neutral-500 italic mb-4">
              // Initialize with your API Key
            </p>
            <p>
              <span className="text-purple-400">import</span> &#123; Tenon
              &#125; <span className="text-purple-400">from</span>{" "}
              <span className="text-emerald-400">'@tenon/node'</span>;
            </p>
            <p className="mt-2">
              <span className="text-blue-400">const</span> tenon ={" "}
              <span className="text-purple-400">new</span>{" "}
              <span className="text-yellow-400">Tenon</span>(&#123; apiKey:
              process.env.TENON_KEY &#125;);
            </p>
            <p className="mt-4 text-neutral-500 italic">// Usage Gating</p>
            <p>
              <span className="text-blue-400">const</span> &#123; allowed &#125;
              = <span className="text-blue-400">await</span> tenon.
              <span className="text-emerald-400">features.canAccess</span>
              (&#123;
            </p>
            <p className="pl-4">
              orgId: <span className="text-orange-300">'org_123'</span>,
            </p>
            <p className="pl-4">
              feature: <span className="text-orange-300">'audit_logs'</span>
            </p>
            <p>&#125;);</p>
          </div>
        </div>
      </section>

      {/* 2. REST API Section */}

      <section
        id="rest"
        className="scroll-mt-24 border-t border-neutral-900 pt-16"
      >
        <div className="flex items-center gap-3 mb-6">
          <Layers className="w-8 h-8 text-orange-500" />
          <h2 className="text-3xl font-bold text-white">Direct REST API</h2>
        </div>
        <p className="text-neutral-400 mb-8 max-w-2xl">
          If we don't have an SDK for your language yet, you can interface
          directly with our global edge API.
        </p>

        <div className="space-y-4">
          <div className="bg-neutral-900/50 border border-neutral-800 rounded-xl p-6">
            <div className="flex items-center gap-4 mb-4">
              <span className="px-2 py-1 bg-emerald-500/10 text-emerald-500 text-[10px] font-bold rounded">
                POST
              </span>
              <code className="text-sm text-neutral-300">/v1/usage/record</code>
            </div>
            <p className="text-xs text-neutral-500 mb-4">
              Required Header:{" "}
              <code className="text-neutral-300">
                Authorization: Bearer {"<API_KEY>"}
              </code>
            </p>
            <div className="bg-black p-4 rounded-lg font-mono text-xs text-neutral-400">
              &#123; "eventType": "api_call", "quantity": 1, "idempotencyKey":
              "..." &#125;
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap Section */}
      <footer className="pt-10">
        <div className="bg-neutral-900/30 border border-neutral-800 p-8 rounded-3xl">
          <h3 className="text-xl font-bold text-white mb-4">SDK Roadmap</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-neutral-400">
                React Hooks / Frontend SDK
              </span>
              <span className="text-neutral-600 italic">Q3 2026</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-neutral-400">Ruby / Rails Gem</span>
              <span className="text-neutral-600 italic">Q4 2026</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
