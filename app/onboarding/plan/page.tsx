"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore, useToastStore } from "@/app/stores";
import { Check, ArrowRight, Loader } from "lucide-react";
import axiosInstance, { clearOnboardingToken } from "@/app/api/axios";

const PLANS = [
  {
    key: "free",
    name: "Free",
    price: "$0",
    interval: "forever",
    description: "Get started and explore",
    features: [
      "1,000 API calls/month",
      "3 team seats",
      "2 webhook endpoints",
      "7-day audit log retention",
      "2 API keys",
    ],
    cta: "Start for free",
    highlight: false,
  },
  {
    key: "pro",
    name: "Pro",
    price: "$49",
    interval: "per month",
    description: "For growing teams",
    features: [
      "50,000 API calls/month",
      "10 team seats",
      "10 webhook endpoints",
      "90-day audit log retention",
      "10 API keys",
      "Data export",
    ],
    cta: "Start 14-day trial",
    highlight: true,
  },
  {
    key: "team",
    name: "Team",
    price: "$149",
    interval: "per month",
    description: "For larger organizations",
    features: [
      "Unlimited API calls",
      "Unlimited seats",
      "Unlimited webhooks",
      "365-day audit log retention",
      "Unlimited API keys",
      "Data export",
      "Priority support",
    ],
    cta: "Start 14-day trial",
    highlight: false,
  },
];

export default function PlanSelectionPage() {
  const router = useRouter();
  const { orgId: storeOrgId } = useAuthStore();
  const { showToast } = useToastStore();
  const [orgId, setOrgId] = useState<string | null>(null);
  const [selecting, setSelecting] = useState<string | null>(null);

  useEffect(() => {
    const id = storeOrgId ?? localStorage.getItem("onboarding_org_id");
    console.log("🔑 orgId resolution:", {
      storeOrgId,
      localOrgId: localStorage.getItem("onboarding_org_id"),
      resolved: id,
    });
    setOrgId(id);
  }, [storeOrgId]);

  const cleanup = () => {
    clearOnboardingToken();
    localStorage.removeItem("onboarding_org_id");
  };

  const handleSelectPlan = async (planKey: string) => {
    console.log("🎯 handleSelectPlan:", {
      orgId,
      storeOrgId,
      sessionOrgId: sessionStorage.getItem("onboarding_org_id"),
    });
    if (!orgId) {
      showToast("Session expired. Please sign up again.", "error");
      router.push("/signup");
      return;
    }

    setSelecting(planKey);

    try {
      const response = await axiosInstance.post(
        `/onboarding/orgs/${orgId}/select-plan`,
        { planKey, trialDays: planKey === "free" ? 0 : 14 },
      );

      if (planKey === "free") {
        cleanup();
        showToast("Free plan activated! Please log in to continue.", "success");
        router.push("/login");
      } else {
        const { clientSecret } = response.data;

        if (clientSecret) {
          cleanup();
          router.push(
            `/onboarding/payment?secret=${clientSecret}&plan=${planKey}`,
          );
        } else {
          cleanup();
          showToast("Trial started! Please log in.", "success");
          router.push("/login");
        }
      }
    } catch (err: any) {
      showToast(
        err.response?.data?.message || "Failed to select plan",
        "error",
      );
    } finally {
      setSelecting(null);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white px-6 py-16">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-3">Choose your plan</h1>
          <p className="text-neutral-400">
            Start free or trial any paid plan for 14 days. No credit card
            required.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PLANS.map((plan) => (
            <div
              key={plan.key}
              className={`rounded-2xl border p-8 flex flex-col ${
                plan.highlight
                  ? "border-emerald-500 bg-emerald-500/5"
                  : "border-neutral-800 bg-neutral-900"
              }`}
            >
              {plan.highlight && (
                <span className="text-xs font-medium text-emerald-500 uppercase tracking-wider mb-4">
                  Most popular
                </span>
              )}

              <h2 className="text-xl font-bold mb-1">{plan.name}</h2>
              <p className="text-neutral-500 text-sm mb-4">
                {plan.description}
              </p>

              <div className="mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-neutral-500 text-sm ml-2">
                  {plan.interval}
                </span>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-sm text-neutral-300"
                  >
                    <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleSelectPlan(plan.key)}
                disabled={!!selecting}
                className={`w-full py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                  plan.highlight
                    ? "bg-emerald-500 text-black hover:bg-emerald-400"
                    : "bg-neutral-800 text-white hover:bg-neutral-700"
                }`}
              >
                {selecting === plan.key ? (
                  <Loader className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    {plan.cta}
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-neutral-600 text-sm mt-8">
          Looking for Enterprise?{" "}
          <a
            href="mailto:sales@tenon.dev"
            className="text-emerald-500 hover:underline"
          >
            Contact sales
          </a>
        </p>
      </div>
    </div>
  );
}
