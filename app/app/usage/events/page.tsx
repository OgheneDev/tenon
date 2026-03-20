"use client";

import { useEffect, useState } from "react";
import {
  Shield,
  Filter,
  ChevronDown,
  Clock,
  User,
  AlertTriangle,
  Info,
  AlertCircle,
} from "lucide-react";
import { useOrganizationStore } from "@/app/stores";
import { useAuthStore } from "@/app/stores";
import axiosInstance from "@/app/api/axios";

interface AuditLog {
  id: string;
  action: string;
  resourceType: string | null;
  resourceId: string | null;
  details: any;
  ipAddress: string | null;
  severity: "info" | "warning" | "critical";
  timestamp: string;
  user: { id: string; email: string; name: string } | null;
}

const ACTION_TYPES = [
  "All",
  "auth.login",
  "auth.logout",
  "auth.email_verified",
  "auth.password_changed",
  "auth.password_reset_completed",
  "auth.profile_updated",
  "user.created",
  "member.invited",
  "member.joined",
  "member.removed",
  "member.invitation_cancelled",
  "subscription.created",
  "subscription.updated",
  "subscription.canceled",
  "billing.invoice_paid",
  "billing.invoice_failed",
  "organization.updated",
  "organization.archived",
  "ownership.transferred",
];

const severityIcon = (severity: string) => {
  if (severity === "critical")
    return <AlertCircle className="w-3.5 h-3.5 text-red-400" />;
  if (severity === "warning")
    return <AlertTriangle className="w-3.5 h-3.5 text-yellow-400" />;
  return <Info className="w-3.5 h-3.5 text-neutral-500" />;
};

const severityBadge = (severity: string) => {
  if (severity === "critical")
    return "bg-red-500/10 text-red-400 border-red-500/20";
  if (severity === "warning")
    return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";
  return "bg-neutral-800 text-neutral-500 border-neutral-700";
};

const formatTime = (ts: string) => {
  const d = new Date(ts);
  return d.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export default function EventLogsPage() {
  const { organization } = useOrganizationStore();
  const { memberships } = useAuthStore();
  const orgId = organization?.id ?? memberships?.[0]?.organizationId;

  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedAction, setSelectedAction] = useState("All");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const limit = 20;

  const fetchLogs = async () => {
    if (!orgId) return;
    setLoading(true);
    try {
      const params: Record<string, any> = {
        page,
        limit,
      };
      if (selectedAction !== "All") params.action = selectedAction;

      const res = await axiosInstance.get("/audit/logs", {
        headers: { "x-org-id": orgId },
        params,
      });

      setLogs(res.data.data ?? []);
      setTotal(res.data.pagination?.total ?? 0);
    } catch (err) {
      console.error("Failed to fetch audit logs:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [orgId, selectedAction, page]);

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="space-y-6">
      <header className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Event Logs</h1>
          <p className="text-neutral-500 mt-1 text-sm">
            Audit trail for all actions in your organization.
          </p>
        </div>

        {/* Action filter */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen((o) => !o)}
            className="flex items-center gap-2 px-4 py-2 bg-neutral-900 border border-neutral-800 rounded-xl text-sm text-neutral-300 hover:border-neutral-700 transition-colors"
          >
            <Filter className="w-4 h-4 text-neutral-500" />
            {selectedAction === "All" ? "All actions" : selectedAction}
            <ChevronDown className="w-4 h-4 text-neutral-500" />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 top-full mt-2 w-64 bg-neutral-900 border border-neutral-800 rounded-xl shadow-xl z-10 overflow-hidden">
              <div className="max-h-72 overflow-y-auto">
                {ACTION_TYPES.map((action) => (
                  <button
                    key={action}
                    onClick={() => {
                      setSelectedAction(action);
                      setPage(1);
                      setDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 text-sm transition-colors font-mono ${
                      selectedAction === action
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "text-neutral-400 hover:bg-neutral-800"
                    }`}
                  >
                    {action}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Logs table */}
      <div className="bg-neutral-900/20 border border-neutral-800 rounded-2xl overflow-hidden">
        {/* Table header */}
        <div className="grid grid-cols-[1fr_140px_100px_140px] gap-4 px-6 py-3 border-b border-neutral-800 text-xs font-bold text-neutral-600 uppercase tracking-widest">
          <span>Action</span>
          <span>User</span>
          <span>Severity</span>
          <span>Time</span>
        </div>

        {loading ? (
          <div className="space-y-0">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="px-6 py-4 border-b border-neutral-800/50 flex gap-4"
              >
                <div className="flex-1 h-4 bg-neutral-800 rounded animate-pulse" />
                <div className="w-24 h-4 bg-neutral-800 rounded animate-pulse" />
                <div className="w-16 h-4 bg-neutral-800 rounded animate-pulse" />
                <div className="w-28 h-4 bg-neutral-800 rounded animate-pulse" />
              </div>
            ))}
          </div>
        ) : logs.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <Shield className="w-10 h-10 text-neutral-800 mb-3" />
            <p className="text-neutral-500 text-sm">No events found</p>
            {selectedAction !== "All" && (
              <button
                onClick={() => setSelectedAction("All")}
                className="text-emerald-500 text-xs mt-2 hover:underline"
              >
                Clear filter
              </button>
            )}
          </div>
        ) : (
          <div>
            {logs.map((log, i) => (
              <div
                key={log.id}
                className={`grid grid-cols-[1fr_140px_100px_140px] gap-4 px-6 py-4 text-sm items-center ${
                  i !== logs.length - 1 ? "border-b border-neutral-800/50" : ""
                } hover:bg-neutral-800/20 transition-colors`}
              >
                {/* Action */}
                <div className="flex items-center gap-2 min-w-0">
                  {severityIcon(log.severity)}
                  <span className="font-mono text-xs text-neutral-300 truncate">
                    {log.action}
                  </span>
                  {log.resourceType && (
                    <span className="text-neutral-700 text-xs shrink-0">
                      · {log.resourceType}
                    </span>
                  )}
                </div>

                {/* User */}
                <div className="flex items-center gap-1.5 min-w-0">
                  <User className="w-3 h-3 text-neutral-600 shrink-0" />
                  <span className="text-xs text-neutral-500 truncate">
                    {log.user?.email ?? "System"}
                  </span>
                </div>

                {/* Severity */}
                <div>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full border ${severityBadge(log.severity)}`}
                  >
                    {log.severity}
                  </span>
                </div>

                {/* Time */}
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3 h-3 text-neutral-700 shrink-0" />
                  <span className="text-xs text-neutral-600">
                    {formatTime(log.timestamp)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between text-sm">
          <p className="text-neutral-600 text-xs">
            Showing {(page - 1) * limit + 1}–{Math.min(page * limit, total)} of{" "}
            {total} events
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-3 py-1.5 bg-neutral-900 border border-neutral-800 rounded-lg text-xs text-neutral-400 hover:border-neutral-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>
            <span className="text-neutral-600 text-xs">
              {page} / {totalPages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-3 py-1.5 bg-neutral-900 border border-neutral-800 rounded-lg text-xs text-neutral-400 hover:border-neutral-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
