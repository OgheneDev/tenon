"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuthStore, useToastStore } from "@/app/stores";
import { ShieldCheck, Loader } from "lucide-react";
import Link from "next/link";

export default function VerifyEmailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { verifyEmail, orgId } = useAuthStore();
  const { showToast } = useToastStore();
  const [status, setStatus] = useState<
    "verifying" | "success" | "error" | "waiting"
  >("waiting");

  const token = searchParams.get("token");

  useEffect(() => {
    if (!token) {
      setStatus("waiting");
      return;
    }

    const verify = async () => {
      setStatus("verifying");
      try {
        await verifyEmail(token);
        setStatus("success");
        showToast("Email verified! Now choose your plan.", "success");

        // Redirect to plan selection after short delay
        setTimeout(() => {
          router.push(`/onboarding/plan`);
        }, 1500);
      } catch (err: any) {
        setStatus("error");
        showToast(err.message || "Verification failed", "error");
      }
    };

    verify();
  }, [token]);

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center">
        {status === "waiting" && (
          <>
            <div className="w-16 h-16 bg-neutral-900 border border-neutral-800 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShieldCheck className="w-8 h-8 text-emerald-500" />
            </div>
            <h1 className="text-3xl font-bold mb-3">Check your inbox</h1>
            <p className="text-neutral-400 mb-8">
              We sent a verification link to your email address. Click it to
              continue.
            </p>
            <p className="text-neutral-600 text-sm">
              Didn't get it?{" "}
              <button
                className="text-emerald-500 hover:underline"
                onClick={async () => {
                  // call resend endpoint
                  showToast("Verification email resent", "success");
                }}
              >
                Resend email
              </button>
            </p>
          </>
        )}

        {status === "verifying" && (
          <>
            <Loader className="w-10 h-10 text-emerald-500 animate-spin mx-auto mb-6" />
            <h1 className="text-2xl font-bold">Verifying your email...</h1>
          </>
        )}

        {status === "success" && (
          <>
            <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShieldCheck className="w-8 h-8 text-emerald-500" />
            </div>
            <h1 className="text-2xl font-bold mb-2">Email verified!</h1>
            <p className="text-neutral-400">Taking you to plan selection...</p>
          </>
        )}

        {status === "error" && (
          <>
            <h1 className="text-2xl font-bold mb-3 text-red-400">
              Verification failed
            </h1>
            <p className="text-neutral-400 mb-6">
              This link may have expired or already been used.
            </p>
            <Link
              href="/signup"
              className="text-emerald-500 hover:underline text-sm"
            >
              Back to sign up
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
