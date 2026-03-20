"use client";

import { useEffect, useState } from "react";
import { Activity, TrendingUp } from "lucide-react";
import { useOrganizationStore } from "@/app/stores";
import { useAuthStore } from "@/app/stores";
import axiosInstance from "@/app/api/axios";

interface UsageEvent {
  eventType: string;
  quantity: number;
  timestamp: string;
}

interface UsageSummary {
  summary: Record<string, { total: number; events: UsageEvent[] }>;
  totalEvents: number;
  period: { start: string; end: string };
}

interface PlanLimits {
  planKey: string;
  periodStart: string;
  periodEnd: string;
  limits: {
    feature: string;
    limit: number | null;
    used: number;
    remaining: number | null;
    percentUsed: number;
  }[];
}

export default function UsagePage() {
  const { organization } = useOrganizationStore();
  const { memberships } = useAuthStore();
  const orgId = organization?.id ?? memberships?.[0]?.organizationId;

  const [summary, setSummary] = useState<UsageSummary | null>(null);
  const [limits, setLimits] = useState<PlanLimits | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!orgId) return;

    const fetch = async () => {
      try {
        const [usageRes, limitsRes] = await Promise.allSettled([
          axiosInstance.get(`/subscriptions/orgs/${orgId}/usage`),
          axiosInstance.get(`/subscriptions/orgs/${orgId}/usage`),
        ]);

        if (usageRes.status === "fulfilled") setSummary(usageRes.value.data);
        if (limitsRes.status === "fulfilled") setLimits(limitsRes.value.data);
      } catch (err) {
        console.error("Failed to fetch usage:", err);
      } finally {
        setLoading(false);
      }
    };

    fetch();
  }, [orgId]);

  const formatNumber = (n: number) => {
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}m`;
    if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
    return String(n);
  };

  const formatLabel = (key: string) =>
    key.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  const eventEntries = summary
    ? Object.entries(summary.summary).sort((a, b) => b[1].total - a[1].total)
    : [];

  const maxTotal = eventEntries.length
    ? Math.max(...eventEntries.map(([, d]) => d.total), 1)
    : 1;

  const colors = [
    "bg-emerald-500",
    "bg-blue-500",
    "bg-purple-500",
    "bg-amber-500",
    "bg-pink-500",
    "bg-teal-500",
  ];

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Usage</h1>
        <p className="text-neutral-500 mt-1 text-sm">
          Breakdown of API activity for your organization this billing period.
        </p>
      </header>

      {/* Summary stat */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-6 bg-neutral-900/40 border border-neutral-800 rounded-2xl">
          <p className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-3">
            Total Events
          </p>
          {loading ? (
            <div className="h-8 w-24 bg-neutral-800 rounded-lg animate-pulse" />
          ) : (
            <p className="text-3xl font-bold">
              {formatNumber(summary?.totalEvents ?? 0)}
            </p>
          )}
          <p className="text-xs text-neutral-600 mt-1">This billing period</p>
        </div>

        <div className="p-6 bg-neutral-900/40 border border-neutral-800 rounded-2xl">
          <p className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-3">
            Event Types
          </p>
          {loading ? (
            <div className="h-8 w-16 bg-neutral-800 rounded-lg animate-pulse" />
          ) : (
            <p className="text-3xl font-bold">{eventEntries.length}</p>
          )}
          <p className="text-xs text-neutral-600 mt-1">
            Distinct event types recorded
          </p>
        </div>
      </div>

      {/* Event type breakdown */}
      <div className="bg-neutral-900/20 border border-neutral-800 rounded-3xl p-8">
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="w-4 h-4 text-emerald-500" />
          <h3 className="text-sm font-bold text-neutral-300">
            Usage by event type
          </h3>
        </div>

        {loading ? (
          <div className="space-y-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="space-y-2">
                <div className="h-4 w-32 bg-neutral-800 rounded animate-pulse" />
                <div className="h-3 bg-neutral-800 rounded-full animate-pulse" />
              </div>
            ))}
          </div>
        ) : eventEntries.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12">
            <Activity className="w-12 h-12 text-neutral-800 mx-auto mb-4" />
            <p className="text-neutral-500 font-mono text-sm">
              No usage recorded yet
            </p>
            <p className="text-neutral-600 text-xs mt-1">
              Events will appear here once your API receives requests
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {eventEntries.map(([eventType, data], index) => {
              const pct = Math.round((data.total / maxTotal) * 100);
              const color = colors[index % colors.length];
              return (
                <div key={eventType}>
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${color}`} />
                      <span className="text-sm text-neutral-300 font-medium">
                        {formatLabel(eventType)}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-neutral-500">
                        {pct}% of peak
                      </span>
                      <span className="text-sm font-bold text-white font-mono">
                        {formatNumber(data.total)}
                      </span>
                    </div>
                  </div>
                  <div className="h-2 bg-neutral-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${color} rounded-full transition-all duration-700`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
