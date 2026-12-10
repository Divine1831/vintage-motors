"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Lock, ShieldCheck, AlertCircle, ArrowRight } from "lucide-react";

function AdminLoginForm() {
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/admin";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const responseText = await res.text();
      let data: { success?: boolean; error?: string; authenticated?: boolean };

      try {
        data = responseText ? JSON.parse(responseText) : {};
      } catch {
        throw new Error("The server returned an invalid response. Please wait for deployment to finish and try again.");
      }

      if (!res.ok || !data.success) {
        throw new Error(data.error || `Sign-in failed (HTTP ${res.status}).`);
      }

      if (!data.authenticated) {
        throw new Error(
          "Credentials are valid but this account is not authorised as a dealership administrator."
        );
      }

      window.location.href = nextPath.startsWith("/admin") ? nextPath : "/admin";
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Sign-in failed.");
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#F7F6F2] min-h-screen flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <span className="text-xs font-bold tracking-[0.25em] text-[#B39463] uppercase block mb-2">
            Vintage Luxury Motors
          </span>
          <h1 className="text-3xl font-extrabold text-[#111111] tracking-tight">
            Showroom Admin
          </h1>
          <p className="mt-2 text-xs text-[#666666]">
            Protected dealership console. Sign in with your Supabase administrator credentials.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl border border-[#E1DED7] shadow-sm p-7 sm:p-8 space-y-4"
        >
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B39463] mb-1">
            <Lock className="w-4 h-4" />
            <span>Secure Sign In</span>
          </div>

          {error && (
            <div className="p-3 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-[#444444] font-medium mb-1 text-xs">
              Administrator Email
            </label>
            <input
              type="email"
              required
              autoComplete="email"
              placeholder="vintageluxurymotors@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#F7F6F2] border border-[#E1DED7] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
            />
          </div>

          <div>
            <label className="block text-[#444444] font-medium mb-1 text-xs">
              Password
            </label>
            <input
              type="password"
              required
              autoComplete="current-password"
              placeholder="••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#F7F6F2] border border-[#E1DED7] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#111111] hover:bg-[#202020] disabled:bg-gray-400 text-white py-3 rounded-full text-xs font-semibold tracking-wider uppercase transition-colors"
          >
            {loading ? "Verifying credentials..." : "Enter Admin Console"}
          </button>

          <div className="pt-4 border-t border-[#F0EFEA] text-[11px] text-[#777777] leading-relaxed space-y-1.5">
            <p className="flex items-start gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#B39463] shrink-0 mt-0.5" />
              <span>
                Access is granted only to accounts present in the Supabase <code>admin_users</code> table
                or the server-side <code>ADMIN_EMAILS</code> allowlist.
              </span>
            </p>
            <p>
              Authentication is handled by Supabase Auth; the secret key never reaches the browser.
            </p>
          </div>
        </form>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111111] hover:text-[#B39463]"
          >
            <span>Return to showroom</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7F6F2]" />}>
      <AdminLoginForm />
    </Suspense>
  );
}
