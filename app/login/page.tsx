"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAuthStore, useToastStore } from "../stores";
import { ChevronRight, Eye, EyeOff, Loader2 } from "lucide-react";

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { login, isLoggingIn } = useAuthStore();
  const { showToast } = useToastStore();

  // Load saved email from localStorage on component mount
  React.useEffect(() => {
    try {
      const savedEmail = localStorage.getItem("rememberedEmail");
      if (savedEmail) {
        setFormData((prev) => ({
          ...prev,
          email: savedEmail,
          rememberMe: true,
        }));
      }
    } catch (error) {
      console.error("Failed to load saved email:", error);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;

    if (type === "checkbox") {
      setFormData((prev) => ({
        ...prev,
        [name]: (e.target as HTMLInputElement).checked,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }

    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      // Save email to localStorage if rememberMe is checked
      if (formData.rememberMe) {
        try {
          localStorage.setItem("rememberedEmail", formData.email);
        } catch (error) {
          console.error("Failed to save email:", error);
        }
      } else {
        // Clear saved email if rememberMe is unchecked
        try {
          localStorage.removeItem("rememberedEmail");
        } catch (error) {
          console.error("Failed to remove saved email:", error);
        }
      }

      // Call login with rememberMe flag
      await login(
        {
          email: formData.email,
          password: formData.password,
        },
        formData.rememberMe,
      );

      showToast("Login Successful", "success");

      // Clear password field only
      setFormData((prev) => ({
        ...prev,
        password: "",
      }));

      window.location.href = "/app";
    } catch (error: any) {
      showToast(
        error?.response?.data?.message || "Failed to login. Please try again.",
        "error",
      );
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="min-h-screen py-20 bg-transparent text-white flex flex-col justify-center items-center px-4 relative">
      <div className="absolute top-0 w-full h-1 bg-linear-to-r from-transparent via-emerald-500/50 to-transparent" />

      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <Link href="/" className="inline-flex items-center gap-2 mb-6 group">
            <div className="w-8 h-8 bg-emerald-500 rounded flex items-center justify-center group-hover:rotate-6 transition-transform">
              <div className="w-4 h-4 bg-black rounded-sm" />
            </div>
            <span className="text-xl font-bold">Tenon</span>
          </Link>
          <h1 className="text-2xl font-bold">Log in to your account</h1>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email address"
              className={`w-full bg-neutral-900/50 border rounded-xl px-4 py-3 focus:border-emerald-500 outline-none transition-all ${
                errors.email ? "border-red-500" : "border-neutral-800"
              }`}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              className={`w-full bg-neutral-900/50 border rounded-xl px-4 py-3 focus:border-emerald-500 outline-none transition-all pr-12 ${
                errors.password ? "border-red-500" : "border-neutral-800"
              }`}
            />
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className="absolute right-3 cursor-pointer top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-white transition-colors"
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleChange}
                className="w-4 h-4 rounded bg-neutral-900/50 border-neutral-800 text-emerald-500 focus:ring-emerald-500 focus:ring-offset-neutral-900"
              />
              <span className="text-sm text-neutral-300">Remember me</span>
            </label>

            <Link
              href="/forgot-password"
              className="text-sm text-emerald-500 hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={isLoggingIn}
            className="w-full bg-emerald-500 cursor-pointer text-black py-3 rounded-xl font-medium hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoggingIn ? (
              <>
                <Loader2 className="animate-spin w-4 h-4" />
                Signing In...
              </>
            ) : (
              <>
                Sign In <ChevronRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-neutral-400">
            Don't have an account?{" "}
            <Link
              href="/signup"
              className="text-emerald-500 hover:underline font-medium"
            >
              Sign up
            </Link>
          </p>
        </div>

        <div className="mt-8 pt-6 border-t border-neutral-800">
          <div className="text-center">
            <p className="text-xs text-neutral-500 mb-2">
              By logging in, you agree to our{" "}
              <Link href="/terms" className="text-emerald-500 hover:underline">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy"
                className="text-emerald-500 hover:underline"
              >
                Privacy Policy
              </Link>
            </p>
            {formData.rememberMe && (
              <p className="text-xs text-neutral-500">
                Your email will be saved for faster login on this device
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
