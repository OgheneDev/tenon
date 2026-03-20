"use client";

import { useEffect, useState } from "react";
import {
  Shield,
  AlertTriangle,
  AlertCircle,
  Info,
  CheckCircle2,
  Clock,
  ChevronDown,
  Loader,
} from "lucide-react";
import { useOrganizationStore } from "@/app/stores";
import { useAuthStore } from "@/app/stores";
import axiosInstance from "@/app/api/axios";

interface SecurityAlert {
  id: string;
  type: string;
  severity: "low" | "medium" | "high" | "critical";
  title: string;
  description: string;
  metadata: any;
  resolved: boolean;
  resolvedAt: string | null;
  createdAt: string;
  organizationId: string | null;
  userId: string | null;
}

interface SecurityMetrics {
  failedLoginAttempts: { date: string; count: number }[];
  securityAlerts: {
    severity: string;
    resolved: boolean;
    count: number;
  }[];
}

const severityConfig = {
  critical: {
    icon: AlertCircle,
    color: "text-red-400",
    bg: "bg-red-500/10 border-red-500/20",
    badge: "bg-red-500/10 text-red-400 border-red-500/20",
    bar: "bg-red-500",
  },
  high: {
    icon: AlertTriangle,
    color: "text-orange-400",
    bg: "bg-orange-500/10 border-orange-500/20",
    badge: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    bar: "bg-orange-500",
  },
  medium: {
    icon: AlertTriangle,
    color: "text-yellow-400",
    bg: "bg-yellow-500/10 border-yellow-500/20",
    badge: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    bar: "bg-yellow-500",
  },
  low: {
    icon: Info,
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/20",
    badge: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    bar: "bg-blue-500",
  },
};

const formatTime = (ts: string) =>
  new Date(ts).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

export default function SecurityPage() {
  const { organization } = useOrganizationStore();
  const { memberships } = useAuthStore();
  const orgId = organization?.id ?? memberships?.[0]?.organizationId;

  const [alerts, setAlerts] = useState<SecurityAlert[]>([]);
  const [metrics, setMetrics] = useState<SecurityMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [resolving, setResolving] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "unresolved" | "resolved">(
    "unresolved",
  );
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const fetchData = async () => {
    if (!orgId) return;
    setLoading(true);
    try {
      const params: Record<string, any> = {};
      if (filter === "unresolved") params.resolved = "false";
      if (filter === "resolved") params.resolved = "true";

      const [alertsRes, metricsRes] = await Promise.allSettled([
        axiosInstance.get("/security/alerts", {
          headers: { "x-org-id": orgId },
          params,
        }),
        axiosInstance.get("/security/metrics", {
          headers: { "x-org-id": orgId },
        }),
      ]);

      if (alertsRes.status === "fulfilled")
        setAlerts(alertsRes.value.data.data ?? []);
      if (metricsRes.status === "fulfilled")
        setMetrics(metricsRes.value.data.data ?? null);
    } catch (err) {
      console.error("Failed to fetch security data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [orgId, filter]);

  const handleResolve = async (alertId: string) => {
    setResolving(alertId);
    try {
      await axiosInstance.patch(
        `/security/alerts/${alertId}/resolve`,
        {},
        { headers: { "x-org-id": orgId } },
      );
      setAlerts((prev) =>
        prev.map((a) =>
          a.id === alertId
            ? { ...a, resolved: true, resolvedAt: new Date().toISOString() }
            : a,
        ),
      );
    } catch (err) {
      console.error("Failed to resolve alert:", err);
    } finally {
      setResolving(null);
    }
  };

  // Build severity summary from metrics
  const severityCounts: Record<string, { total: number; resolved: number }> =
    {};
  if (metrics) {
    for (const row of metrics.securityAlerts) {
      if (!severityCounts[row.severity]) {
        severityCounts[row.severity] = { total: 0, resolved: 0 };
      }
      severityCounts[row.severity]!.total += row.count;
      if (row.resolved) severityCounts[row.severity]!.resolved += row.count;
    }
  }

  const severityOrder = ["critical", "high", "medium", "low"] as const;
  const maxCount = Math.max(
    ...Object.values(severityCounts).map((v) => v.total),
    1,
  );

  const unresolvedCount = alerts.filter((a) => !a.resolved).length;

  const filterLabels = {
    all: "All alerts",
    unresolved: "Unresolved",
    resolved: "Resolved",
  };

  return (
    <div className="space-y-8">
      <header className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Security</h1>
          <p className="text-neutral-500 mt-1 text-sm">
            Monitor threats and security events in your organization.
          </p>
        </div>

        {unresolvedCount > 0 && (
          <div className="flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-xl">
            <AlertCircle className="w-4 h-4 text-red-400" />
            <span className="text-red-400 text-sm font-medium">
              {unresolvedCount} unresolved{" "}
              {unresolvedCount === 1 ? "alert" : "alerts"}
            </span>
          </div>
        )}
      </header>

      {/* Metrics — alerts by severity */}
      <div className="bg-neutral-900/20 border border-neutral-800 rounded-3xl p-8">
        <h3 className="text-sm font-bold text-neutral-300 mb-6">
          Alerts by severity
        </h3>

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="space-y-2">
                <div className="h-3 w-20 bg-neutral-800 rounded animate-pulse" />
                <div className="h-2 bg-neutral-800 rounded-full animate-pulse" />
              </div>
            ))}
          </div>
        ) : Object.keys(severityCounts).length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8">
            <Shield className="w-10 h-10 text-neutral-800 mb-3" />
            <p className="text-neutral-500 text-sm">
              No security events recorded
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {severityOrder.map((sev) => {
              const data = severityCounts[sev];
              if (!data) return null;
              const config = severityConfig[sev];
              const pct = Math.round((data.total / maxCount) * 100);
              const resolvedPct =
                data.total > 0
                  ? Math.round((data.resolved / data.total) * 100)
                  : 0;

              return (
                <div key={sev}>
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-2">
                      <config.icon className={`w-3.5 h-3.5 ${config.color}`} />
                      <span className="text-sm text-neutral-300 capitalize font-medium">
                        {sev}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${config.badge}`}
                      >
                        {data.total}
                      </span>
                    </div>
                    <span className="text-xs text-neutral-600">
                      {resolvedPct}% resolved
                    </span>
                  </div>
                  <div className="h-2 bg-neutral-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${config.bar} rounded-full transition-all duration-700`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Alerts list */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">Security alerts</h2>

          {/* Filter dropdown */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen((o) => !o)}
              className="flex items-center gap-2 px-4 py-2 bg-neutral-900 border border-neutral-800 rounded-xl text-sm text-neutral-300 hover:border-neutral-700 transition-colors"
            >
              {filterLabels[filter]}
              <ChevronDown className="w-4 h-4 text-neutral-500" />
            </button>
            {dropdownOpen && (
              <div className="absolute right-0 top-full mt-2 w-44 bg-neutral-900 border border-neutral-800 rounded-xl shadow-xl z-10 overflow-hidden">
                {(["unresolved", "all", "resolved"] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => {
                      setFilter(f);
                      setDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                      filter === f
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "text-neutral-400 hover:bg-neutral-800"
                    }`}
                  >
                    {filterLabels[f]}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-20 bg-neutral-900/40 border border-neutral-800 rounded-2xl animate-pulse"
              />
            ))}
          </div>
        ) : alerts.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-neutral-800 rounded-2xl">
            <CheckCircle2 className="w-10 h-10 text-neutral-700 mx-auto mb-3" />
            <p className="text-neutral-500 text-sm">
              {filter === "unresolved"
                ? "No unresolved alerts — all clear"
                : "No alerts found"}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {alerts.map((alert) => {
              const config =
                severityConfig[alert.severity] ?? severityConfig.low;
              const Icon = config.icon;
              return (
                <div
                  key={alert.id}
                  className={`p-5 border rounded-2xl ${
                    alert.resolved
                      ? "bg-neutral-900/10 border-neutral-800/50 opacity-60"
                      : config.bg
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <Icon
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          alert.resolved ? "text-neutral-600" : config.color
                        }`}
                      />
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-sm font-medium text-white">
                            {alert.title}
                          </h4>
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${config.badge}`}
                          >
                            {alert.severity}
                          </span>
                          {alert.resolved && (
                            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-neutral-800 text-neutral-500 border border-neutral-700">
                              Resolved
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-neutral-500">
                          {alert.description}
                        </p>
                        <div className="flex items-center gap-1 mt-2">
                          <Clock className="w-3 h-3 text-neutral-700" />
                          <span className="text-xs text-neutral-600">
                            {formatTime(alert.createdAt)}
                          </span>
                          {alert.resolved && alert.resolvedAt && (
                            <span className="text-xs text-neutral-700 ml-2">
                              · Resolved {formatTime(alert.resolvedAt)}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {!alert.resolved && (
                      <button
                        onClick={() => handleResolve(alert.id)}
                        disabled={resolving === alert.id}
                        className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 bg-neutral-900 border border-neutral-700 rounded-lg text-xs text-neutral-400 hover:border-emerald-500/50 hover:text-emerald-400 transition-all disabled:opacity-50"
                      >
                        {resolving === alert.id ? (
                          <Loader className="w-3 h-3 animate-spin" />
                        ) : (
                          <CheckCircle2 className="w-3 h-3" />
                        )}
                        Resolve
                      </button>
                    )}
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
