"use client";

import { useEffect, useState, useRef } from "react";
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
  const dropdownRef = useRef<HTMLDivElement>(null);
  const limit = 20;

  // Handle clicking outside of dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const fetchLogs = async () => {
    if (!orgId) return;
    setLoading(true);
    try {
      const params: Record<string, any> = { page, limit };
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
    <div className="space-y-6 max-w-6xl mx-auto pb-10 px-4 sm:px-0">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Event Logs
          </h1>
          <p className="text-neutral-500 mt-1 text-sm">
            Audit trail for all actions in your organization.
          </p>
        </div>

        <div className="relative w-full sm:w-auto" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen((o) => !o)}
            className="w-full sm:w-auto flex items-center justify-between sm:justify-start gap-2 px-4 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-sm text-neutral-300 hover:border-neutral-700 transition-colors"
          >
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-neutral-500" />
              <span className="truncate max-w-37.5">
                {selectedAction === "All" ? "All actions" : selectedAction}
              </span>
            </div>
            <ChevronDown
              className={`w-4 h-4 text-neutral-500 transition-transform ${dropdownOpen ? "rotate-180" : ""}`}
            />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 top-full mt-2 w-full sm:w-64 bg-neutral-900 border border-neutral-800 rounded-xl shadow-2xl z-20 overflow-hidden">
              <div className="max-h-64 overflow-y-auto overscroll-contain">
                {ACTION_TYPES.map((action) => (
                  <button
                    key={action}
                    onClick={() => {
                      setSelectedAction(action);
                      setPage(1);
                      setDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-3 text-xs transition-colors font-mono border-b border-neutral-800/50 last:border-0 ${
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

      <div className="bg-neutral-900/20 border border-neutral-800 rounded-2xl overflow-hidden">
        {/* Responsive Header: Hidden on mobile */}
        <div className="hidden sm:grid grid-cols-[1fr_180px_100px_150px] gap-4 px-6 py-3 border-b border-neutral-800 text-[10px] font-bold text-neutral-600 uppercase tracking-widest">
          <span>Action</span>
          <span>User</span>
          <span>Severity</span>
          <span>Time</span>
        </div>

        {loading ? (
          <div className="divide-y divide-neutral-800/50">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="px-6 py-6 sm:py-4 flex flex-col sm:flex-row gap-4 animate-pulse"
              >
                <div className="flex-1 h-4 bg-neutral-800 rounded w-3/4" />
                <div className="flex gap-4">
                  <div className="w-20 h-4 bg-neutral-800 rounded" />
                  <div className="w-20 h-4 bg-neutral-800 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : logs.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Shield className="w-12 h-12 text-neutral-800 mb-3" />
            <p className="text-neutral-500 text-sm">No events found</p>
          </div>
        ) : (
          <div className="divide-y divide-neutral-800/50">
            {logs.map((log) => (
              <div
                key={log.id}
                className="flex flex-col sm:grid sm:grid-cols-[1fr_180px_100px_150px] gap-3 sm:gap-4 px-4 sm:px-6 py-4 text-sm items-start sm:items-center hover:bg-neutral-800/20 transition-colors"
              >
                {/* Action Row - Mobile: Top, Desktop: Column 1 */}
                <div className="flex items-center gap-2 min-w-0 w-full sm:w-auto">
                  <div className="shrink-0">{severityIcon(log.severity)}</div>
                  <span className="font-mono text-[11px] sm:text-xs text-neutral-300 truncate">
                    {log.action}
                  </span>
                  {log.resourceType && (
                    <span className="text-neutral-600 text-[10px] sm:text-xs shrink-0 bg-neutral-800/50 px-1.5 py-0.5 rounded">
                      {log.resourceType}
                    </span>
                  )}
                </div>

                {/* Metadata Row (Mobile: horizontal wrap, Desktop: columns) */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 w-full sm:contents">
                  {/* User */}
                  <div className="flex items-center gap-1.5 min-w-0">
                    <User className="w-3 h-3 text-neutral-600 shrink-0" />
                    <span className="text-[11px] sm:text-xs text-neutral-500 truncate">
                      {log.user?.email ?? "System"}
                    </span>
                  </div>

                  {/* Severity */}
                  <div className="sm:block">
                    <span
                      className={`text-[9px] font-bold uppercase tracking-tighter px-2 py-0.5 rounded border ${severityBadge(log.severity)}`}
                    >
                      {log.severity}
                    </span>
                  </div>

                  {/* Time */}
                  <div className="flex items-center gap-1.5 ml-auto sm:ml-0">
                    <Clock className="w-3 h-3 text-neutral-700 shrink-0" />
                    <span className="text-[11px] sm:text-xs text-neutral-600 whitespace-nowrap">
                      {formatTime(log.timestamp)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pagination: Responsive flow */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <p className="text-neutral-600 text-xs order-2 sm:order-1">
            Showing {(page - 1) * limit + 1}–{Math.min(page * limit, total)} of{" "}
            {total}
          </p>
          <div className="flex items-center gap-3 order-1 sm:order-2 w-full sm:w-auto justify-between sm:justify-start">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="flex-1 sm:flex-none px-4 py-2 bg-neutral-900 border border-neutral-800 rounded-xl text-xs text-neutral-400 disabled:opacity-30 transition-all"
            >
              Previous
            </button>
            <span className="text-neutral-500 text-xs tabular-nums font-medium">
              {page} <span className="text-neutral-700 mx-1">/</span>{" "}
              {totalPages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="flex-1 sm:flex-none px-4 py-2 bg-neutral-900 border border-neutral-800 rounded-xl text-xs text-neutral-400 disabled:opacity-30 transition-all"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
