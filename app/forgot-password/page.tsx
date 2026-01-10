"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, MailCheck } from "lucide-react";

export default function ForgotPasswordPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-transperant text-white flex flex-col justify-center items-center px-4 relative">
      <div className="w-full max-w-sm">
        {!submitted ? (
          <>
            <div className="text-center mb-10">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 text-neutral-500 hover:text-white transition-colors mb-8 group"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                Back to login
              </Link>
              <h1 className="text-3xl font-bold">Reset Password</h1>
              <p className="text-neutral-400 mt-2">
                Enter your email and we&apos;ll send you a link to reset your
                password.
              </p>
            </div>

            <div className="bg-neutral-900/50 border border-neutral-800 p-8 rounded-2xl">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-6"
              >
                <div>
                  <label className="block text-sm font-medium text-neutral-400 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full bg-black border border-neutral-800 rounded-xl px-4 py-3 focus:border-emerald-500 outline-none transition-colors"
                  />
                </div>
                <button className="w-full bg-emerald-500 cursor-pointer text-black py-3 rounded-xl font-bold hover:bg-emerald-400 transition-all">
                  Send Reset Link
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="text-center p-8 bg-neutral-900 border border-neutral-800 rounded-2xl animate-in zoom-in-95 duration-300">
            <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <MailCheck className="w-8 h-8 text-emerald-500" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Check your email</h2>
            <p className="text-neutral-400 mb-8 leading-relaxed">
              If an account exists for that address, we&apos;ve sent password
              reset instructions.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="text-emerald-500 hover:text-emerald-400 font-medium text-sm"
            >
              Didn&apos;t receive it? Try again.
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
