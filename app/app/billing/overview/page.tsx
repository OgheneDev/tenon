"use client";

import { useEffect, useState } from "react";
import {
  CreditCard,
  ExternalLink,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Loader,
  FileText,
} from "lucide-react";
import { useOrganizationStore } from "@/app/stores";
import { useAuthStore } from "@/app/stores";
import axiosInstance from "@/app/api/axios";

interface Subscription {
  id: string;
  planKey: string;
  status: string;
  currentPeriodStart: string | null;
  currentPeriodEnd: string | null;
  cancelAtPeriodEnd: boolean;
  trialEnd: string | null;
  plan: {
    key: string;
    name: string;
    billingInterval: string | null;
  } | null;
  features: Record<string, number | "unlimited">;
}

interface Invoice {
  id: string;
  amountDue: number;
  amountPaid: number;
  status: string;
  createdAt: string;
  hostedInvoiceUrl: string | null;
  periodStart: string | null;
  periodEnd: string | null;
}

const PLAN_FEATURES: Record<string, string[]> = {
  free: [
    "1,000 API calls/month",
    "3 team seats",
    "2 webhook endpoints",
    "7-day audit log retention",
    "2 API keys",
  ],
  pro: [
    "50,000 API calls/month",
    "10 team seats",
    "10 webhook endpoints",
    "90-day audit log retention",
    "Data export",
  ],
  team: [
    "Unlimited API calls",
    "Unlimited seats",
    "Unlimited webhooks",
    "365-day audit log retention",
    "Priority support",
  ],
};

const statusConfig: Record<
  string,
  { label: string; color: string; bg: string; icon: any }
> = {
  active: {
    label: "Active",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10 border-emerald-500/20",
    icon: CheckCircle2,
  },
  trialing: {
    label: "Trial",
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/20",
    icon: Clock,
  },
  past_due: {
    label: "Past Due",
    color: "text-red-400",
    bg: "bg-red-500/10 border-red-500/20",
    icon: AlertTriangle,
  },
  canceled: {
    label: "Canceled",
    color: "text-neutral-500",
    bg: "bg-neutral-800 border-neutral-700",
    icon: AlertTriangle,
  },
};

const formatDate = (d: string | null) => {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};

const formatAmount = (cents: number) => `$${(cents / 100).toFixed(2)}`;

const planLabel = (key: string) => key.charAt(0).toUpperCase() + key.slice(1);

export default function BillingPage() {
  const { organization } = useOrganizationStore();
  const { memberships } = useAuthStore();
  const orgId = organization?.id ?? memberships?.[0]?.organizationId;

  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancelLoading, setCancelLoading] = useState(false);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);

  useEffect(() => {
    if (!orgId) return;

    const fetch = async () => {
      try {
        const [subRes, invRes] = await Promise.allSettled([
          axiosInstance.get(
            `/subscriptions/orgs/${orgId}/subscriptions/current`,
          ),
          axiosInstance.get(`/v1/invoices`, {
            headers: { "x-org-id": orgId },
          }),
        ]);

        if (subRes.status === "fulfilled") setSubscription(subRes.value.data);
        if (invRes.status === "fulfilled")
          setInvoices(invRes.value.data.invoices ?? []);
      } catch (err) {
        console.error("Failed to fetch billing:", err);
      } finally {
        setLoading(false);
      }
    };

    fetch();
  }, [orgId]);

  const handleCancelAtPeriodEnd = async () => {
    if (!subscription) return;
    setCancelLoading(true);
    try {
      await axiosInstance.delete(
        `/subscriptions/orgs/${orgId}/subscriptions/${subscription.id}`,
        { params: { immediately: "false" } },
      );
      setSubscription((s) => (s ? { ...s, cancelAtPeriodEnd: true } : s));
      setShowCancelConfirm(false);
    } catch (err) {
      console.error("Failed to cancel:", err);
    } finally {
      setCancelLoading(false);
    }
  };

  const status = subscription
    ? (statusConfig[subscription.status] ?? statusConfig.active)
    : null;

  const features = subscription
    ? (PLAN_FEATURES[subscription.planKey] ?? [])
    : [];

  return (
    <div className="space-y-10">
      <h1 className="text-3xl font-bold tracking-tight">
        Billing & Subscription
      </h1>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 h-52 bg-neutral-900/40 border border-neutral-800 rounded-3xl animate-pulse" />
          <div className="h-52 bg-neutral-900/40 border border-neutral-800 rounded-3xl animate-pulse" />
        </div>
      ) : !subscription ? (
        <div className="text-center py-16 border border-dashed border-neutral-800 rounded-3xl">
          <CreditCard className="w-10 h-10 text-neutral-700 mx-auto mb-3" />
          <p className="text-neutral-500">No active subscription found.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Current plan card */}
            <div className="md:col-span-2 p-8 bg-emerald-500/5 border border-emerald-500/20 rounded-3xl relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <h2 className="text-emerald-500 font-bold uppercase tracking-widest text-xs">
                    Current Plan
                  </h2>
                  {status && (
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full border ${status.bg} ${status.color}`}
                    >
                      {status.label}
                    </span>
                  )}
                </div>

                <p className="text-4xl font-extrabold mb-2">
                  {planLabel(subscription.planKey)}
                </p>

                {subscription.status === "trialing" &&
                  subscription.trialEnd && (
                    <p className="text-blue-400 text-sm mb-2">
                      Trial ends {formatDate(subscription.trialEnd)}
                    </p>
                  )}

                {subscription.cancelAtPeriodEnd && (
                  <p className="text-yellow-400 text-sm mb-2 flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Cancels {formatDate(subscription.currentPeriodEnd)}
                  </p>
                )}

                <p className="text-neutral-400 mb-2 text-sm">
                  {subscription.currentPeriodEnd &&
                  !subscription.cancelAtPeriodEnd
                    ? `Renews ${formatDate(subscription.currentPeriodEnd)}`
                    : subscription.cancelAtPeriodEnd
                      ? `Access until ${formatDate(subscription.currentPeriodEnd)}`
                      : ""}
                </p>

                <div className="flex items-center gap-3 mt-6">
                  {!subscription.cancelAtPeriodEnd &&
                    subscription.status !== "canceled" &&
                    subscription.planKey !== "free" && (
                      <button
                        onClick={() => setShowCancelConfirm(true)}
                        className="text-xs text-neutral-500 hover:text-red-400 transition-colors"
                      >
                        Cancel subscription
                      </button>
                    )}
                </div>

                {/* Cancel confirm */}
                {showCancelConfirm && (
                  <div className="mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-xl space-y-3">
                    <p className="text-sm text-red-300">
                      Your subscription will remain active until{" "}
                      <strong>
                        {formatDate(subscription.currentPeriodEnd)}
                      </strong>
                      , then cancel automatically.
                    </p>
                    <div className="flex gap-2">
                      <button
                        onClick={handleCancelAtPeriodEnd}
                        disabled={cancelLoading}
                        className="text-xs bg-red-500/20 text-red-400 border border-red-500/30 px-3 py-1.5 rounded-lg hover:bg-red-500/30 transition-all disabled:opacity-50 flex items-center gap-1"
                      >
                        {cancelLoading && (
                          <Loader className="w-3 h-3 animate-spin" />
                        )}
                        Confirm cancellation
                      </button>
                      <button
                        onClick={() => setShowCancelConfirm(false)}
                        className="text-xs text-neutral-500 hover:text-white px-3 py-1.5"
                      >
                        Keep subscription
                      </button>
                    </div>
                  </div>
                )}
              </div>
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-emerald-500/10 blur-[100px] rounded-full" />
            </div>

            {/* Plan features */}
            <div className="p-8 bg-neutral-900/20 border border-neutral-800 rounded-3xl space-y-4">
              <h3 className="font-bold text-white">Plan includes</h3>
              <ul className="space-y-3">
                {features.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-neutral-400"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              {subscription.planKey !== "team" && (
                <a
                  href="/app/billing/upgrade"
                  className="mt-2 block text-center text-xs text-emerald-500 hover:underline"
                >
                  Upgrade plan →
                </a>
              )}
            </div>
          </div>

          {/* Billing period */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                label: "Period start",
                value: formatDate(subscription.currentPeriodStart),
              },
              {
                label: "Period end",
                value: formatDate(subscription.currentPeriodEnd),
              },
              {
                label: "Billing interval",
                value: subscription.plan?.billingInterval ?? "Monthly",
              },
              {
                label: "Plan",
                value: planLabel(subscription.planKey),
              },
            ].map((item) => (
              <div
                key={item.label}
                className="p-5 bg-neutral-900/20 border border-neutral-800 rounded-2xl"
              >
                <p className="text-[10px] font-bold text-neutral-600 uppercase tracking-widest mb-2">
                  {item.label}
                </p>
                <p className="text-sm font-medium text-neutral-300">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Invoices */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold">Invoice history</h2>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-14 bg-neutral-900/40 border border-neutral-800 rounded-xl animate-pulse"
              />
            ))}
          </div>
        ) : invoices.length === 0 ? (
          <div className="text-center py-10 border border-dashed border-neutral-800 rounded-2xl">
            <FileText className="w-8 h-8 text-neutral-700 mx-auto mb-2" />
            <p className="text-neutral-500 text-sm">No invoices yet</p>
          </div>
        ) : (
          <div className="bg-neutral-900/20 border border-neutral-800 rounded-2xl overflow-hidden">
            <div className="grid grid-cols-[1fr_100px_100px_80px] gap-4 px-6 py-3 border-b border-neutral-800 text-xs font-bold text-neutral-600 uppercase tracking-widest">
              <span>Period</span>
              <span>Amount</span>
              <span>Status</span>
              <span></span>
            </div>
            {invoices.map((inv, i) => (
              <div
                key={inv.id}
                className={`grid grid-cols-[1fr_100px_100px_80px] gap-4 px-6 py-4 items-center text-sm ${
                  i !== invoices.length - 1
                    ? "border-b border-neutral-800/50"
                    : ""
                } hover:bg-neutral-800/20 transition-colors`}
              >
                <span className="text-neutral-400 text-xs">
                  {formatDate(inv.periodStart)} — {formatDate(inv.periodEnd)}
                </span>
                <span className="font-mono text-white text-xs">
                  {formatAmount(inv.amountPaid)}
                </span>
                <span
                  className={`text-xs font-medium ${
                    inv.status === "paid"
                      ? "text-emerald-400"
                      : inv.status === "open"
                        ? "text-yellow-400"
                        : "text-neutral-500"
                  }`}
                >
                  {inv.status.charAt(0).toUpperCase() + inv.status.slice(1)}
                </span>
                {inv.hostedInvoiceUrl ? (
                  <a
                    href={inv.hostedInvoiceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs text-neutral-500 hover:text-white transition-colors"
                  >
                    View <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <span />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
