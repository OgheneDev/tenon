"use client";

import Link from "next/link";
import { ChevronRight, Github, Chrome } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="min-h-screen py-20 bg-transperant text-white flex flex-col justify-center items-center px-4 relative">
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

        <div className="space-y-4 mb-8">
          <button className="w-full cursor-pointer bg-white text-black py-3 rounded-xl font-bold hover:bg-neutral-200 transition-all flex items-center justify-center gap-3">
            <Chrome className="w-5 h-5" /> Continue with Google
          </button>
          <button className="w-full cursor-pointer bg-neutral-900 border border-neutral-800 text-white py-3 rounded-xl font-bold hover:bg-neutral-800 transition-all flex items-center justify-center gap-3">
            <Github className="w-5 h-5" /> Continue with GitHub
          </button>
        </div>

        <div className="relative mb-8 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-neutral-900" />
          </div>
          <span className="relative bg-black px-4 text-xs text-neutral-500 uppercase tracking-widest">
            Or email
          </span>
        </div>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="Email address"
            className="w-full bg-neutral-900/50 border border-neutral-800 rounded-xl px-4 py-3 focus:border-emerald-500 outline-none transition-all"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full bg-neutral-900/50 border border-neutral-800 rounded-xl px-4 py-3 focus:border-emerald-500 outline-none transition-all"
          />
          <button className="w-full bg-emerald-500 text-black py-3 rounded-xl font-bold hover:bg-emerald-400 transition-all flex items-center justify-center gap-2">
            Sign In <ChevronRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-6 flex justify-between text-sm">
          <Link href="/signup" className="text-emerald-500 hover:underline">
            Create account
          </Link>
          <Link
            href="/forgot-password"
            className="opacity-50
            hover:opacity-100
            transition-opacity"
          >
            Forgot password?
          </Link>
        </div>
      </div>
    </div>
  );
}
