"use client";

import { Box, ShieldCheck, Zap, UserCheck, AlertCircle } from "lucide-react";

export default function FeaturesDocs() {
  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-4xl font-extrabold text-white mb-4">
          Feature Access Control
        </h1>
        <p className="text-lg text-neutral-400">
          How Tenon controls access to premium features based on subscription
          plans and usage limits.
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-6 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl">
          <Zap className="text-emerald-500 mb-4" />
          <h3 className="text-white font-bold mb-2">Feature Flags</h3>
          <p className="text-sm text-neutral-400">
            Simple On/Off switches that enable or disable entire features like
            audit logs or webhooks based on subscription level.
          </p>
        </div>
        <div className="p-6 bg-blue-500/5 border border-blue-500/10 rounded-2xl">
          <Box className="text-blue-500 mb-4" />
          <h3 className="text-white font-bold mb-2">Usage-Based Limits</h3>
          <p className="text-sm text-neutral-400">
            Features with monthly quotas that track consumption, like API calls
            or data exports, with clear overage protection.
          </p>
        </div>
      </div>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-white">How It Works</h2>
        <div className="bg-black border border-neutral-800 rounded-xl p-6 font-mono text-sm leading-relaxed text-neutral-300">
          <p className="text-neutral-600 mb-2">
            // Every request checks the organization's subscription
          </p>
          <p>1. Identify organization from API key or user token</p>
          <p>2. Load active subscription and plan details</p>
          <p>3. Check if requested feature is included in the current plan</p>
          <p>
            4. For metered features: verify monthly quota hasn't been exceeded
          </p>
          <p>5. Allow or block access based on subscription entitlements</p>
        </div>
      </section>

      <section className="border-t border-neutral-900 pt-10">
        <h2 className="text-2xl font-bold text-white mb-4">
          Available Features by Plan
        </h2>
        <div className="overflow-hidden border border-neutral-800 rounded-xl">
          <table className="w-full text-left text-sm">
            <thead className="bg-neutral-900 text-neutral-400">
              <tr>
                <th className="p-4 font-medium italic">Feature</th>
                <th className="p-4 font-medium italic">Access Type</th>
                <th className="p-4 font-medium italic">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-900 text-neutral-300">
              <tr>
                <td className="p-4 font-mono text-emerald-400">API Requests</td>
                <td className="p-4 text-xs">Monthly Quota</td>
                <td className="p-4">Number of API calls allowed per month</td>
              </tr>
              <tr>
                <td className="p-4 font-mono text-emerald-400">Audit Logs</td>
                <td className="p-4 text-xs">Feature Flag</td>
                <td className="p-4">
                  Access to comprehensive activity logging
                </td>
              </tr>
              <tr>
                <td className="p-4 font-mono text-emerald-400">Team Roles</td>
                <td className="p-4 text-xs">Feature Flag</td>
                <td className="p-4">
                  Granular role-based access control for team members
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
