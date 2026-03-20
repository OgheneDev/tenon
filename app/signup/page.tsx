"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Eye, EyeOff, Loader2 } from "lucide-react";
import { useAuthStore, useToastStore } from "../stores";

export default function SignUpPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    organization: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showInstructions, setShowInstructions] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { signup, isSigningUp } = useAuthStore();
  const { showToast } = useToastStore();

  // Basic Strength Logic
  const getStrength = (pass: string) => {
    let score = 0;
    if (pass.length > 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    return score;
  };

  const strength = getStrength(formData.password);
  const colors = [
    "bg-neutral-800",
    "bg-red-500",
    "bg-orange-500",
    "bg-yellow-500",
    "bg-emerald-500",
  ];

  const strengthLabels = [
    "Enter a password",
    "Weak",
    "Fair",
    "Good",
    "Strong password",
  ];

  const instructions = [
    "At least 9 characters long",
    "Include uppercase letters (A-Z)",
    "Include numbers (0-9)",
    "Include special characters (!@#$% etc.)",
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }

    // Clear confirm password error if passwords match
    if (
      (name === "password" && value === formData.confirmPassword) ||
      (name === "confirmPassword" && value === formData.password)
    ) {
      if (errors.confirmPassword) {
        setErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors.confirmPassword;
          return newErrors;
        });
      }
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!formData.organization.trim()) {
      newErrors.organization = "Organization is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 9) {
      newErrors.password = "Password must be at least 9 characters";
    } else if (!/[A-Z]/.test(formData.password)) {
      newErrors.password =
        "Password must include at least one uppercase letter";
    } else if (!/[0-9]/.test(formData.password)) {
      newErrors.password = "Password must include at least one number";
    } else if (!/[^A-Za-z0-9]/.test(formData.password)) {
      newErrors.password =
        "Password must include at least one special character";
    }

    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      await signup({
        name: formData.fullName,
        organizationName: formData.organization,
        email: formData.email,
        password: formData.password,
      });

      // Clear form
      setFormData({
        fullName: "",
        organization: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      // Show next steps — do NOT redirect
      showToast(
        "Account created! Check your email to verify your address before continuing.",
        "success",
      );
    } catch (error: any) {
      showToast(
        error?.message || "Failed to create account. Please try again.",
        "error",
      );
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  return (
    <div className="min-h-screen bg-transparent text-white flex flex-col lg:flex-row relative">
      <div className="hidden lg:flex flex-1 flex-col justify-between p-12 bg-neutral-950 border-r border-neutral-900">
        <Link href="/" className="font-bold text-xl text-emerald-500">
          Tenon
        </Link>
        <div>
          <h2 className="text-4xl font-bold mb-6">
            Scale your SaaS <br />
            billing with confidence.
          </h2>
          <div className="space-y-4">
            {[
              "Organization-wide metering",
              "Instant feature gating",
              "Audit-ready logs",
            ].map((t) => (
              <div key={t} className="flex items-center gap-3 text-neutral-400">
                <ShieldCheck className="w-5 h-5 text-emerald-500" /> {t}
              </div>
            ))}
          </div>
        </div>
        <p className="text-neutral-600 text-sm">© 2026 Tenon Infrastructure.</p>
      </div>

      <div className="flex-1 flex flex-col justify-center px-6 py-12 lg:px-20">
        <div className="max-w-md w-full mx-auto">
          <h1 className="text-3xl font-bold mb-2">Get started</h1>
          <p className="text-neutral-400 mb-8">
            Join the developers building modern billing.
          </p>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Full Name"
                  className={`w-full bg-neutral-900 border rounded-xl px-4 py-3 focus:border-emerald-500 outline-none ${
                    errors.fullName ? "border-red-500" : "border-neutral-800"
                  }`}
                />
                {errors.fullName && (
                  <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>
                )}
              </div>
              <div>
                <input
                  type="text"
                  name="organization"
                  value={formData.organization}
                  onChange={handleChange}
                  placeholder="Organization"
                  className={`w-full bg-neutral-900 border rounded-xl px-4 py-3 focus:border-emerald-500 outline-none ${
                    errors.organization
                      ? "border-red-500"
                      : "border-neutral-800"
                  }`}
                />
                {errors.organization && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.organization}
                  </p>
                )}
              </div>
            </div>

            <div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Work email"
                className={`w-full bg-neutral-900 border rounded-xl px-4 py-3 focus:border-emerald-500 outline-none ${
                  errors.email ? "border-red-500" : "border-neutral-800"
                }`}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            <div className="space-y-4">
              {/* Password Field */}
              <div>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    onFocus={() => setShowInstructions(true)}
                    onBlur={() => setShowInstructions(false)}
                    placeholder="Password"
                    className={`w-full bg-neutral-900 border rounded-xl px-4 py-3 focus:border-emerald-500 outline-none pr-12 ${
                      errors.password ? "border-red-500" : "border-neutral-800"
                    }`}
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-neutral-400 hover:text-white transition-colors"
                    onClick={togglePasswordVisibility}
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">{errors.password}</p>
                )}
              </div>

              {/* Confirm Password Field */}
              <div>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm Password"
                    className={`w-full bg-neutral-900 border rounded-xl px-4 py-3 focus:border-emerald-500 outline-none pr-12 ${
                      errors.confirmPassword
                        ? "border-red-500"
                        : "border-neutral-800"
                    }`}
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-neutral-400 hover:text-white transition-colors"
                    onClick={toggleConfirmPasswordVisibility}
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>

              {/* Password Instructions */}
              {showInstructions && (
                <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 animate-fadeIn">
                  <h4 className="text-sm font-medium mb-2 text-emerald-500">
                    Password Requirements:
                  </h4>
                  <ul className="space-y-1 text-xs text-neutral-400">
                    {instructions.map((instruction, index) => {
                      const isMet =
                        index === 0
                          ? formData.password.length > 8
                          : index === 1
                            ? /[A-Z]/.test(formData.password)
                            : index === 2
                              ? /[0-9]/.test(formData.password)
                              : /[^A-Za-z0-9]/.test(formData.password);

                      return (
                        <li key={index} className="flex items-center gap-2">
                          <div
                            className={`w-2 h-2 rounded-full ${
                              isMet ? "bg-emerald-500" : "bg-neutral-700"
                            }`}
                          />
                          <span
                            className={
                              isMet ? "text-emerald-400" : "text-neutral-500"
                            }
                          >
                            {instruction}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {/* Password Strength Meter */}
              <div className="flex gap-1 h-1 mt-2">
                {[1, 2, 3, 4].map((step) => (
                  <div
                    key={step}
                    className={`flex-1 rounded-full transition-colors ${
                      step <= strength ? colors[strength] : "bg-neutral-800"
                    }`}
                  />
                ))}
              </div>
              <div className="flex justify-between items-center">
                <p className="text-[10px] text-neutral-500 uppercase tracking-wider pt-1">
                  {strengthLabels[strength]}
                </p>
                <button
                  type="button"
                  onClick={() => setShowInstructions(!showInstructions)}
                  className="text-xs cursor-pointer text-neutral-500 hover:text-emerald-500 transition-colors"
                >
                  {showInstructions ? "Hide requirements" : "Show requirements"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSigningUp}
              className="w-full bg-emerald-500 text-black py-4 rounded-xl font-medium cursor-pointer hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSigningUp ? (
                <>
                  <Loader2 className="animate-spin" />
                  Creating Account...
                </>
              ) : (
                <>
                  Create My Account <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <p className="mt-8 text-neutral-500 text-sm">
            Already have an account?{" "}
            <Link href="/login" className="text-emerald-500 font-medium">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
