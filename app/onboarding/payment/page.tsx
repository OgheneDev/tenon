"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { stripePromise } from "@/app/lib/stripe";
import { useToastStore } from "@/app/stores";
import { Loader, ShieldCheck, ArrowRight } from "lucide-react";
import Link from "next/link";

// ── Inner form — must be inside <Elements> ─────────────────
function CardForm({ planKey }: { planKey: string }) {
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
      // confirmSetup saves the card without charging it
      // Stripe will charge it automatically when trial ends
      const { error } = await stripe.confirmSetup({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/onboarding/payment/complete`,
        },
        redirect: "if_required",
      });

      if (error) {
        showToast(error.message || "Failed to save card", "error");
        setIsSubmitting(false);
        return;
      }

      // Card saved successfully
      showToast(
        `${planKey === "pro" ? "Pro" : "Team"} trial started! You won't be charged until your trial ends.`,
        "success",
      );
      router.push("/login");
    } catch (err: any) {
      showToast(err.message || "Something went wrong", "error");
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement
        options={{
          layout: "tabs",
          fields: {
            billingDetails: { email: "auto" },
          },
        }}
      />

      <button
        type="submit"
        disabled={!stripe || !elements || isSubmitting}
        className="w-full bg-emerald-500 text-black py-4 rounded-xl cursor-pointer font-medium flex items-center justify-center gap-2 hover:bg-emerald-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <Loader className="w-4 h-4 animate-spin" />
        ) : (
          <>
            Start my trial <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>

      <p className="text-center text-neutral-500 text-xs">
        Your card won't be charged until your 14-day trial ends. Cancel anytime
        before then.
      </p>
    </form>
  );
}

// ── Page wrapper — provides Stripe context ─────────────────
export default function PaymentPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const clientSecret = searchParams.get("secret");
  const planKey = searchParams.get("plan") ?? "pro";

  // If no clientSecret in URL, something went wrong
  useEffect(() => {
    if (!clientSecret) {
      router.push("/onboarding/plan");
    }
  }, [clientSecret, router]);

  if (!clientSecret) {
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
          <h2 className="text-3xl font-bold mb-6">
            Your 14-day trial starts now.
          </h2>
          <div className="space-y-4">
            {[
              "No charge until your trial ends",
              "Cancel anytime before day 14",
              "Full access to all features immediately",
              "We'll remind you 3 days before you're charged",
            ].map((t) => (
              <div key={t} className="flex items-center gap-3 text-neutral-400">
                <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" />
                {t}
              </div>
            ))}
          </div>
        </div>
        <p className="text-neutral-600 text-sm">© 2026 Tenon Infrastructure.</p>
      </div>

      {/* Right panel — card form */}
      <div className="flex-1 flex flex-col justify-center px-6 py-12 lg:px-20">
        <div className="max-w-md w-full mx-auto">
          <div className="mb-2">
            <span className="text-xs font-medium text-emerald-500 uppercase tracking-wider">
              Step 3 of 3
            </span>
          </div>
          <h1 className="text-3xl font-bold mb-2">Save your payment details</h1>
          <p className="text-neutral-400 mb-8">
            We'll save your card now and only charge you after your free trial.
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
            <CardForm planKey={planKey} />
          </Elements>
        </div>
      </div>
    </div>
  );
}
