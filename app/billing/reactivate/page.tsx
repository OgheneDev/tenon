"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { stripePromise } from "../../../lib/stripe";
import { useAuthStore, useToastStore } from "@/app/stores";
import axiosInstance from "@/app/api/axios";
import { Loader, AlertTriangle, ArrowRight } from "lucide-react";
import Link from "next/link";

// ── Inner form ─────────────────────────────────────────────
function ReactivateForm({ amountDue }: { amountDue: number }) {
  const stripe = useStripe();
  const elements = useElements();
  const router = useRouter();
  const { showToast } = useToastStore();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setIsSubmitting(true);

    try {
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/billing/reactivate/complete`,
        },
        redirect: "if_required",
      });

      if (error) {
        showToast(error.message || "Payment failed", "error");
        setIsSubmitting(false);
        return;
      }

      showToast("Subscription reactivated! Logging you in...", "success");
      router.push("/login");
    } catch (err: any) {
      showToast(err.message || "Something went wrong", "error");
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement />

      <button
        type="submit"
        disabled={!stripe || !elements || isSubmitting}
        className="w-full bg-emerald-500 text-black py-4 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-emerald-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <Loader className="w-4 h-4 animate-spin" />
        ) : (
          <>
            Pay ${(amountDue / 100).toFixed(2)} and reactivate
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  );
}

// ── Page ───────────────────────────────────────────────────
export default function ReactivatePage() {
  const router = useRouter();
  const { orgId } = useAuthStore();
  const { showToast } = useToastStore();
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [amountDue, setAmountDue] = useState(0);
  const [planKey, setPlanKey] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!orgId) {
      router.push("/login");
      return;
    }

    const fetchReactivation = async () => {
      try {
        const response = await axiosInstance.post(
          `/onboarding/orgs/${orgId}/reactivate`,
        );
        setClientSecret(response.data.clientSecret);
        setAmountDue(response.data.amountDue);
        setPlanKey(response.data.planKey);
      } catch (err: any) {
        showToast(
          err.response?.data?.message || "Failed to load reactivation",
          "error",
        );
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchReactivation();
  }, [orgId]);

  if (loading || !clientSecret) {
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
        <Loader className="w-8 h-8 text-emerald-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col lg:flex-row">
      {/* Left panel */}
      <div className="hidden lg:flex flex-1 flex-col justify-between p-12 bg-neutral-950 border-r border-neutral-900">
        <Link href="/" className="font-bold text-xl text-emerald-500">
          Tenon
        </Link>
        <div>
          <div className="flex items-center gap-3 mb-6">
            <AlertTriangle className="w-6 h-6 text-yellow-500" />
            <span className="text-yellow-500 font-medium">
              Subscription expired
            </span>
          </div>
          <h2 className="text-3xl font-bold mb-4">
            Reactivate your {planKey} plan
          </h2>
          <p className="text-neutral-400">
            Your trial ended and we couldn't collect payment. Enter your card
            below to reactivate immediately.
          </p>
        </div>
        <p className="text-neutral-600 text-sm">© 2026 Tenon Infrastructure.</p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex flex-col justify-center px-6 py-12 lg:px-20">
        <div className="max-w-md w-full mx-auto">
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 mb-8 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
            <div>
              <p className="text-yellow-400 font-medium text-sm">
                Your subscription has expired
              </p>
              <p className="text-neutral-400 text-sm mt-1">
                Pay the outstanding balance of{" "}
                <strong className="text-white">
                  ${(amountDue / 100).toFixed(2)}
                </strong>{" "}
                to restore access.
              </p>
            </div>
          </div>

          <h1 className="text-3xl font-bold mb-2">Update payment</h1>
          <p className="text-neutral-400 mb-8">
            Enter your card details to reactivate your {planKey} plan.
          </p>

          <Elements
            stripe={stripePromise}
            options={{
              clientSecret,
              appearance: {
                theme: "night",
                variables: {
                  colorPrimary: "#10b981",
                  colorBackground: "#171717",
                  colorText: "#ffffff",
                  colorDanger: "#ef4444",
                  borderRadius: "12px",
                  fontFamily: "inherit",
                },
              },
            }}
          >
            <ReactivateForm amountDue={amountDue} />
          </Elements>

          <p className="text-center text-neutral-600 text-sm mt-6">
            Want to downgrade instead?{" "}
            <Link
              href="/onboarding/plan"
              className="text-emerald-500 hover:underline"
            >
              Choose a different plan
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
