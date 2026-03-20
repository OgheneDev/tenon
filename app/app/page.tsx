"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Activity,
  Users,
  ShieldCheck,
  CreditCard,
  Loader,
} from "lucide-react";
import { useOrganizationStore } from "@/app/stores";
import { useAuthStore } from "@/app/stores";
import axiosInstance from "@/app/api/axios";

interface UsageSummary {
  summary: Record<string, { total: number }>;
}

interface SecurityAlert {
  id: string;
  resolved: boolean;
}

interface Subscription {
  planKey: string;
  status: string;
  currentPeriodEnd: string | null;
}

export default function OverviewPage() {
  const { organization, currentOrganizationMembers, fetchOrganizationMembers } =
    useOrganizationStore();
  const { memberships } = useAuthStore();

  const orgId = organization?.id ?? memberships?.[0]?.organizationId;

  const [usage, setUsage] = useState<UsageSummary | null>(null);
  const [alerts, setAlerts] = useState<SecurityAlert[]>([]);
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!orgId) return;

    // Fetch members if not already loaded
    if (currentOrganizationMembers.length === 0) {
      fetchOrganizationMembers(orgId);
    }

    const fetchMetrics = async () => {
      try {
        const [usageRes, alertsRes, subRes] = await Promise.allSettled([
          axiosInstance.get(`/subscriptions/orgs/${orgId}/usage`),
          axiosInstance.get(`/audit/security/alerts`, {
            headers: { "x-org-id": orgId },
          }),
          axiosInstance.get(
            `/subscriptions/orgs/${orgId}/subscriptions/current`,
          ),
        ]);

        if (usageRes.status === "fulfilled") setUsage(usageRes.value.data);
        if (alertsRes.status === "fulfilled")
          setAlerts(alertsRes.value.data.data ?? []);
        if (subRes.status === "fulfilled") setSubscription(subRes.value.data);
      } catch (err) {
        console.error("Failed to fetch overview metrics:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMetrics();
  }, [orgId]);

  const memberCount = currentOrganizationMembers.length;
  const apiCallsTotal = usage?.summary?.["api_calls"]?.total ?? 0;
  const unresolvedAlerts = alerts.filter((a) => !a.resolved).length;

  const formatNumber = (n: number) => {
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}m`;
    if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
    return String(n);
  };

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const humanizeText = (text: string): string => {
    if (!text) return "";

    return text
      .replace(/[_-]/g, " ")
      .replace(/([A-Z])/g, " $1")
      .split(" ")
      .filter((word) => word.length > 0)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");
  };

  const statusColor = (status: string) => {
    if (status === "active") return "text-emerald-400";
    if (status === "trialing") return "text-blue-400";
    if (status === "past_due") return "text-red-400";
    return "text-neutral-400";
  };

  const stats = [
    {
      label: "Team Members",
      value: loading ? null : memberCount,
      icon: Users,
      sub: loading ? "Loading..." : `${memberCount} active`,
    },
    {
      label: "API Calls",
      value: loading ? null : formatNumber(apiCallsTotal),
      icon: Activity,
      sub: loading ? "Loading..." : "This billing period",
    },
    {
      label: "Security Alerts",
      value: loading ? null : unresolvedAlerts,
      icon: ShieldCheck,
      sub: loading
        ? "Loading..."
        : unresolvedAlerts === 0
          ? "All clear"
          : `${unresolvedAlerts} unresolved`,
      highlight: unresolvedAlerts > 0,
    },
  ];

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-xs font-bold text-emerald-500 uppercase tracking-[0.2em] mb-2">
          Systems Online
        </h2>
        <h1 className="text-4xl font-extrabold tracking-tight">
          Organization Overview
        </h1>
        {organization?.name && (
          <p className="text-neutral-500 mt-1 text-sm">{organization.name}</p>
        )}
      </header>

      {/* Subscription strip */}
      {subscription && (
        <div className="flex items-center gap-4 px-5 py-3 bg-neutral-900/30 border border-neutral-800 rounded-xl text-sm">
          <CreditCard className="w-4 h-4 text-neutral-500 shrink-0" />
          <span className="text-neutral-400">
            <span className="text-white font-medium">
              {humanizeText(subscription.planKey)} plan
            </span>{" "}
            ·{" "}
            <span className={statusColor(subscription.status)}>
              {humanizeText(subscription.status)}
            </span>
          </span>
          {subscription.currentPeriodEnd && (
            <span className="text-neutral-600 ml-auto">
              Renews {formatDate(subscription.currentPeriodEnd)}
            </span>
          )}
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className={`p-6 bg-neutral-900/40 border rounded-2xl hover:border-emerald-500/30 transition-colors group ${
              stat.highlight ? "border-red-500/40" : "border-neutral-800"
            }`}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-black rounded-lg border border-neutral-800">
                <stat.icon
                  className={`w-5 h-5 ${
                    stat.highlight ? "text-red-400" : "text-neutral-400"
                  }`}
                />
              </div>
            </div>
            <p className="text-sm text-neutral-500 font-medium">{stat.label}</p>
            {loading ? (
              <div className="h-9 w-20 bg-neutral-800 rounded-lg animate-pulse mt-1" />
            ) : (
              <p className="text-3xl font-bold mt-1 tracking-tighter">
                {stat.value}
              </p>
            )}
            <p className="text-xs text-neutral-600 mt-1">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Usage breakdown */}
      <div className="bg-neutral-900/20 border border-neutral-800 rounded-3xl p-8">
        <h3 className="text-sm font-bold text-neutral-300 mb-6">
          Usage breakdown
        </h3>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-8 bg-neutral-800/50 rounded-lg animate-pulse"
              />
            ))}
          </div>
        ) : !usage || Object.keys(usage.summary).length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10">
            <Activity className="w-12 h-12 text-neutral-800 mx-auto mb-4" />
            <p className="text-neutral-500 font-mono text-sm">
              No usage recorded yet
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {Object.entries(usage.summary).map(([eventType, data]) => {
              const max = Math.max(
                ...Object.values(usage.summary).map((d) => d.total),
                1,
              );
              const pct = Math.round((data.total / max) * 100);
              return (
                <div key={eventType}>
                  <div className="flex justify-between text-xs text-neutral-500 mb-1">
                    <span className="font-mono">{humanizeText(eventType)}</span>
                    <span className="font-bold text-white">
                      {formatNumber(data.total)}
                    </span>
                  </div>
                  <div className="h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full transition-all duration-500"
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
