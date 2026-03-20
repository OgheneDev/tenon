"use client";
import React, { useState, useEffect, useCallback } from "react";
import { useAuthStore } from "@/app/stores";
import { usePathname, useRouter } from "next/navigation";
import { ErrorScreen } from "./ErrorScreen";
import { LoadingScreen } from "./LoadingScreen";

const PUBLIC_ROUTES = [
  "/login",
  "/signup",
  "/forgot-password",
  "/reset-password",
  "/verify-email",
  "/onboarding",
  "/billing/reactivate",
  "/",
  "/docs",
  "/contact",
];

const isPublicRoute = (pathname: string) =>
  PUBLIC_ROUTES.some((route) => {
    if (route === "/") return pathname === "/";
    return pathname.startsWith(route);
  });

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [error, setError] = useState<string | null>(null);
  const [isInitialCheck, setIsInitialCheck] = useState(true);

  const { authUser, isCheckingAuth, checkAuth, onboardingRequired } =
    useAuthStore();

  const handleRedirect = useCallback(
    (redirectPath: string) => {
      if (pathname !== redirectPath) {
        router.replace(redirectPath);
      }
    },
    [router, pathname],
  );

  useEffect(() => {
    const performAuthCheck = async () => {
      if (isInitialCheck) {
        try {
          await checkAuth();
        } catch (err) {
          console.error("❌ Auth check error:", err);
          setError("Authentication check failed. Please try again.");
        } finally {
          setIsInitialCheck(false);
        }
      }
    };
    performAuthCheck();
  }, [checkAuth, isInitialCheck]);

  useEffect(() => {
    if (!isCheckingAuth && !isInitialCheck) {
      const onPublic = isPublicRoute(pathname);
      setError(null);

      if (!authUser && !onPublic) {
        handleRedirect("/login");
      } else if (authUser && onPublic && !onboardingRequired) {
        handleRedirect("/app");
      }
    }
  }, [
    authUser,
    isCheckingAuth,
    isInitialCheck,
    pathname,
    handleRedirect,
    onboardingRequired,
  ]);

  const handleRetry = useCallback(async () => {
    setError(null);
    setIsInitialCheck(true);
  }, []);

  if (isCheckingAuth || isInitialCheck) {
    return <LoadingScreen />;
  }

  if (error) {
    return <ErrorScreen error={error} onRetry={handleRetry} />;
  }

  const onPublic = isPublicRoute(pathname);
  const shouldShowContent = (authUser && !onPublic) || (!authUser && onPublic);

  if (!shouldShowContent) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen">
      {children}
      {error && (
        <div className="fixed bottom-4 right-4 bg-red-100 border border-red-300 text-red-800 px-4 py-2 rounded-lg shadow-lg">
          {error}
        </div>
      )}
    </div>
  );
}
