"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useToastStore } from "@/app/stores";
import { Loader } from "lucide-react";

export default function ReactivateCompletePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { showToast } = useToastStore();

  useEffect(() => {
    const redirectStatus = searchParams.get("redirect_status");

    if (redirectStatus === "succeeded") {
      showToast("Subscription reactivated! Please log in.", "success");
      router.push("/login");
    } else {
      showToast("Payment failed. Please try again.", "error");
      router.push("/billing/reactivate");
    }
  }, []);

  return (
    <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
      <Loader className="w-8 h-8 text-emerald-500 animate-spin" />
    </div>
  );
}
