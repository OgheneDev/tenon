"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Github, Chrome, ShieldCheck, Info } from "lucide-react";

export default function SignUpPage() {
  const [password, setPassword] = useState("");
  const [showInstructions, setShowInstructions] = useState(false);

  // Basic Strength Logic
  const getStrength = (pass: string) => {
    let score = 0;
    if (pass.length > 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    return score;
  };

  const strength = getStrength(password);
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

  return (
    <div className="min-h-screen bg-transperant text-white flex flex-col lg:flex-row relative">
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

          <div className="grid grid-cols-2 gap-4 mb-8">
            <button className="flex items-center cursor-pointer justify-center gap-2 bg-neutral-900 border border-neutral-800 py-3 rounded-xl hover:bg-neutral-800 transition-all">
              <Github className="w-5 h-5" /> GitHub
            </button>
            <button className="flex items-center cursor-pointer justify-center gap-2 bg-neutral-900 border border-neutral-800 py-3 rounded-xl hover:bg-neutral-800 transition-all">
              <Chrome className="w-5 h-5" /> Google
            </button>
          </div>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Full Name"
                className="bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 focus:border-emerald-500 outline-none"
              />
              <input
                type="text"
                placeholder="Organization"
                className="bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 focus:border-emerald-500 outline-none"
              />
            </div>
            <input
              type="email"
              placeholder="Work email"
              className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 focus:border-emerald-500 outline-none"
            />

            <div className="space-y-2">
              <div className="relative">
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setShowInstructions(true)}
                  onBlur={() => setShowInstructions(false)}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 focus:border-emerald-500 outline-none pr-10"
                />
                <button
                  type="button"
                  className="absolute right-3 top-3 text-neutral-500 hover:text-neutral-300"
                  onClick={() => setShowInstructions(!showInstructions)}
                >
                  <Info className="w-5 h-5" />
                </button>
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
                          ? password.length > 8
                          : index === 1
                          ? /[A-Z]/.test(password)
                          : index === 2
                          ? /[0-9]/.test(password)
                          : /[^A-Za-z0-9]/.test(password);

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
                  {showInstructions ? "Hide tips" : "Show requirements"}
                </button>
              </div>
            </div>

            <button className="w-full bg-emerald-500 text-black py-4 rounded-xl font-bold hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 mt-4">
              Create My Account <ArrowRight className="w-4 h-4" />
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
