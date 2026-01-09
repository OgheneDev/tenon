"use client";

import { Box, ShieldCheck, Zap, UserCheck, AlertCircle } from "lucide-react";

export default function FeaturesDocs() {
  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-4xl font-extrabold text-white mb-4">
          Enforcing Features
        </h1>
        <p className="text-lg text-neutral-400">
          How Tenon uses the{" "}
          <code className="text-emerald-400">requireFeature</code> middleware to
          gate access to logic.
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-6 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl">
          <Zap className="text-emerald-500 mb-4" />
          <h3 className="text-white font-bold mb-2">Boolean Features</h3>
          <p className="text-sm text-neutral-400">
            Simple On/Off switches for features like{" "}
            <code className="text-neutral-300">webhooks</code> or{" "}
            <code className="text-neutral-300">audit_logs</code>.
          </p>
        </div>
        <div className="p-6 bg-blue-500/5 border border-blue-500/10 rounded-2xl">
          <Box className="text-blue-500 mb-4" />
          <h3 className="text-white font-bold mb-2">Metered Features</h3>
          <p className="text-sm text-neutral-400">
            Features with numeric limits (e.g.,{" "}
            <code className="text-neutral-300">feature_checks: 5000</code>).
          </p>
        </div>
      </div>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-white">Middleware Usage</h2>
        <div className="bg-black border border-neutral-800 rounded-xl p-6 font-mono text-sm leading-relaxed text-neutral-300">
          <p className="text-neutral-600 mb-2">// Protect any Express route</p>
          <p>
            router.get(<span className="text-orange-300">"/export"</span>,
          </p>
          <p className="pl-4">authMiddleware,</p>
          <p className="pl-4 text-emerald-400 font-bold">
            requireFeature("data_export"),
          </p>
          <p className="pl-4">(req, res) ={`>`} ...</p>
          <p>);</p>
        </div>
      </section>

      <section className="border-t border-neutral-900 pt-10">
        <h2 className="text-2xl font-bold text-white mb-4">Feature Keys</h2>
        <div className="overflow-hidden border border-neutral-800 rounded-xl">
          <table className="w-full text-left text-sm">
            <thead className="bg-neutral-900 text-neutral-400">
              <tr>
                <th className="p-4 font-medium italic">Key</th>
                <th className="p-4 font-medium italic">Type</th>
                <th className="p-4 font-medium italic">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-900 text-neutral-300">
              <tr>
                <td className="p-4 font-mono text-emerald-400">
                  feature_checks
                </td>
                <td className="p-4 text-xs">Metered</td>
                <td className="p-4">Monthly quota for gating calls</td>
              </tr>
              <tr>
                <td className="p-4 font-mono text-emerald-400">audit_logs</td>
                <td className="p-4 text-xs">Boolean</td>
                <td className="p-4">Access to the audit log router</td>
              </tr>
              <tr>
                <td className="p-4 font-mono text-emerald-400">rbac</td>
                <td className="p-4 text-xs">Boolean</td>
                <td className="p-4">
                  Ability to assign roles via MemberController
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
