"use client";

import React from "react";
import {
  Lock,
  ShieldAlert,
  Key,
  Fingerprint,
  Activity,
  EyeOff,
} from "lucide-react";

export default function SecurityDocs() {
  return (
    <div className="space-y-16 pb-24">
      <header>
        <h1 className="text-5xl font-extrabold text-white mb-6 tracking-tighter">
          Security & Compliance
        </h1>
        <p className="text-xl text-neutral-400 max-w-3xl leading-relaxed">
          Tenon implements a{" "}
          <span className="text-emerald-500">Zero-Trust</span> architecture for
          API access and multi-tenant data storage.
        </p>
      </header>

      {/* 1. Authentication & Session Management */}
      <section id="authentication" className="scroll-mt-24">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-blue-500/10 rounded-lg">
            <Fingerprint className="w-6 h-6 text-blue-500" />
          </div>
          <h2 className="text-3xl font-bold text-white">Authentication</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4 text-neutral-400">
            <p>
              Identity is managed via <strong>Dual-Token JWTs</strong>. Access
              tokens are short-lived, while Refresh tokens utilize a{" "}
              <code>tokenVersion</code> column in the database for instant
              global revocation.
            </p>
            <ul className="space-y-2 text-sm">
              <li className="flex gap-2">
                <Lock className="w-4 h-4 text-emerald-500" /> Argon2/Bcrypt
                Password Hashing
              </li>
              <li className="flex gap-2">
                <Lock className="w-4 h-4 text-emerald-500" /> Email Verification
                Enforcement
              </li>
              <li className="flex gap-2">
                <Lock className="w-4 h-4 text-emerald-500" /> tokenVersion
                Rotation on Logout
              </li>
            </ul>
          </div>
          <div className="bg-black border border-neutral-800 rounded-xl p-6 font-mono text-[12px] text-neutral-300">
            <p className="text-neutral-500 mb-2">// Token Payload Structure</p>
            <p>&#123;</p>
            <p className="pl-4">"userId": 102,</p>
            <p className="pl-4">"orgId": 45,</p>
            <p className="pl-4">
              "role": <span className="text-orange-300">"admin"</span>,
            </p>
            <p className="pl-4">"version": 2</p>
            <p>&#125;</p>
          </div>
        </div>
      </section>

      {/* 2. Security Monitoring & Brute Force Protection */}

      <section id="monitoring" className="scroll-mt-24">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-rose-500/10 rounded-lg">
            <ShieldAlert className="w-6 h-6 text-rose-500" />
          </div>
          <h2 className="text-3xl font-bold text-white">
            Security Monitoring & Threat Detection
          </h2>
        </div>

        <div className="bg-neutral-900/30 border border-neutral-800 rounded-2xl p-8">
          <p className="text-neutral-400 mb-6">
            Tenon continuously monitors login activity and API usage to detect
            suspicious patterns and protect your organization from security
            threats.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 bg-black rounded-xl border border-neutral-800">
              <h4 className="text-rose-400 font-bold text-sm mb-2">
                Brute Force Protection
              </h4>
              <p className="text-xs text-neutral-500">
                Automatically detects and flags accounts after multiple failed
                login attempts, preventing unauthorized access through repeated
                guessing.
              </p>
            </div>
            <div className="p-4 bg-black rounded-xl border border-neutral-800">
              <h4 className="text-blue-400 font-bold text-sm mb-2">
                Suspicious Activity Detection
              </h4>
              <p className="text-xs text-neutral-500">
                Identifies unusual patterns like simultaneous logins from
                different geographic locations or abnormal API usage spikes.
              </p>
            </div>
          </div>

          <div className="mt-6 grid md:grid-cols-2 gap-4">
            <div className="p-4 bg-black rounded-xl border border-neutral-800">
              <h4 className="text-emerald-400 font-bold text-sm mb-2">
                Real-time Alerts
              </h4>
              <p className="text-xs text-neutral-500">
                Security incidents generate immediate alerts with severity
                levels ranging from informational to critical threats.
              </p>
            </div>
            <div className="p-4 bg-black rounded-xl border border-neutral-800">
              <h4 className="text-purple-400 font-bold text-sm mb-2">
                Historical Analysis
              </h4>
              <p className="text-xs text-neutral-500">
                Comprehensive logging enables investigation of past security
                events and trend analysis to improve protection over time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. API Key Security */}
      <section id="api-keys" className="scroll-mt-24">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-amber-500/10 rounded-lg">
            <Key className="w-6 h-6 text-amber-500" />
          </div>
          <h2 className="text-3xl font-bold text-white">API Key Management</h2>
        </div>
        <div className="space-y-6">
          <p className="text-neutral-400">
            Tenon API keys are never stored in plain text. We utilize a{" "}
            <span className="text-white font-semibold">
              Write-Once-Read-Never
            </span>{" "}
            pattern.
          </p>
          <div className="bg-[#050505] border border-neutral-800 rounded-xl p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-8 w-8 rounded bg-emerald-500/20 flex items-center justify-center text-emerald-500 text-xs">
                1
              </div>
              <p className="text-sm text-neutral-300 font-mono">
                UUID v4 generated on request
              </p>
            </div>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-8 w-8 rounded bg-emerald-500/20 flex items-center justify-center text-emerald-500 text-xs">
                2
              </div>
              <p className="text-sm text-neutral-300 font-mono">
                Key is hashed via Bcrypt (10 rounds)
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="h-8 w-8 rounded bg-emerald-500/20 flex items-center justify-center text-emerald-500 text-xs">
                3
              </div>
              <p className="text-sm text-neutral-300 font-mono">
                Raw key returned once; only hash persists
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Rate Limiting */}
      <section id="rate-limiting" className="scroll-mt-24">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-purple-500/10 rounded-lg">
            <Activity className="w-6 h-6 text-purple-500" />
          </div>
          <h2 className="text-3xl font-bold text-white">
            Global Rate Limiting
          </h2>
        </div>
        <p className="text-neutral-400 mb-6">
          Powered by Redis, rate limits are enforced at the organization level
          and scale dynamically with your subscription plan.
        </p>
        <div className="overflow-hidden border border-neutral-800 rounded-xl">
          <table className="w-full text-left text-sm">
            <thead className="bg-neutral-900 text-neutral-400">
              <tr>
                <th className="p-4 font-medium">Plan</th>
                <th className="p-4 font-medium">Burst Limit (per min)</th>
                <th className="p-4 font-medium">Headers</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-900 text-neutral-300">
              <tr>
                <td className="p-4">Free</td>
                <td className="p-4 font-mono">1,000</td>
                <td className="p-4 text-xs text-neutral-500">
                  X-RateLimit-Limit
                </td>
              </tr>
              <tr>
                <td className="p-4 text-emerald-400 font-bold">Pro</td>
                <td className="p-4 font-mono">10,000</td>
                <td className="p-4 text-xs text-neutral-500">
                  X-RateLimit-Remaining
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 5. Data Isolation & Compliance */}
      <section
        id="data-isolation"
        className="scroll-mt-24 border-t border-neutral-900 pt-16"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-emerald-500/10 rounded-lg">
            <EyeOff className="w-6 h-6 text-emerald-500" />
          </div>
          <h2 className="text-3xl font-bold text-white">
            Isolation & Compliance
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-6 border border-neutral-800 rounded-2xl bg-neutral-900/20">
            <h4 className="text-white font-bold mb-3">Logical Row Isolation</h4>
            <p className="text-sm text-neutral-500 leading-relaxed">
              Every database query includes a mandatory{" "}
              <code>organization_id</code> predicate. This is verified at the
              ORM level, preventing "cross-tenant leak" even if an ID is
              guessed.
            </p>
          </div>
          <div className="p-6 border border-neutral-800 rounded-2xl bg-neutral-900/20">
            <h4 className="text-white font-bold mb-3">Audit Trails</h4>
            <p className="text-sm text-neutral-500 leading-relaxed">
              Admin actions (password changes, profile updates) generate
              immutable logs with IP and User-Agent metadata for SOC2 compliance
              readiness.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
