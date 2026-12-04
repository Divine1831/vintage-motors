"use client";

import React, { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { getBrowserClient } from "@/lib/supabase/client";
import { ShieldCheck, Lock, AlertCircle, LogOut } from "lucide-react";

export function AdminAuthGate({ children }: { children: React.ReactNode }) {
  const sb = getBrowserClient();
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!sb) {
      setReady(true);
      return;
    }
    sb.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setReady(true);
    });
    const { data: sub } = sb.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, [sb]);

  const signIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sb) return;
    setError(null);
    setLoading(true);
    const { data, error: err } = await sb.auth.signInWithPassword({ email: email.trim(), password });
    setLoading(false);
    if (err) {
      setError(err.message);
      return;
    }
    if (data.user?.app_metadata?.role !== "admin") {
      // Server also enforces this (role or ADMIN_EMAILS allow-list); this is just early feedback.
      setError(null);
    }
  };

  if (!ready) {
    return <div className="min-h-[60vh] flex items-center justify-center text-sm text-[#777777]">Checking session…</div>;
  }

  if (!sb) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-3xl border border-[#E1DED7] p-8 text-center space-y-3">
          <AlertCircle className="w-10 h-10 text-[#B39463] mx-auto" />
          <h1 className="text-xl font-bold text-[#111111]">Admin unavailable</h1>
          <p className="text-xs text-[#666666]">
            Supabase is not configured. Set <code>NEXT_PUBLIC_SUPABASE_URL</code>, <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> and{" "}
            the server-only secret key (see .env.example), then reload.
          </p>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4 py-12 bg-[#F7F6F2]">
        <form onSubmit={signIn} className="max-w-sm w-full bg-white rounded-3xl border border-[#E1DED7] p-8 shadow-sm space-y-4">
          <div className="text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#111111] text-[#B39463] flex items-center justify-center mx-auto mb-3">
              <Lock className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-bold tracking-[0.2em] text-[#B39463] uppercase">Staff only</span>
            <h1 className="text-2xl font-extrabold text-[#111111] mt-1">Vintage Luxury Motors Admin</h1>
          </div>
          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
          <div className="text-xs space-y-3">
            <div>
              <label className="block text-[#444444] font-medium mb-1" htmlFor="admin-email">Email</label>
              <input id="admin-email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#F7F6F2] border border-[#E1DED7] rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#111111]" />
            </div>
            <div>
              <label className="block text-[#444444] font-medium mb-1" htmlFor="admin-password">Password</label>
              <input id="admin-password" type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#F7F6F2] border border-[#E1DED7] rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#111111]" />
            </div>
          </div>
          <button type="submit" disabled={loading}
            className="w-full bg-[#111111] hover:bg-[#202020] disabled:bg-gray-400 text-white py-3 rounded-full text-xs font-semibold uppercase tracking-wider">
            {loading ? "Signing in…" : "Sign in"}
          </button>
          <p className="text-[11px] text-[#777777] text-center flex items-center justify-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#B39463]" /> Secured by Supabase Auth
          </p>
        </form>
      </div>
    );
  }

  return (
    <div>
      <div className="bg-[#111111] text-[#E1DED7] text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between">
          <span>Signed in as <strong className="text-white">{session.user.email}</strong></span>
          <button onClick={() => sb.auth.signOut()} className="inline-flex items-center gap-1.5 hover:text-white">
            <LogOut className="w-3.5 h-3.5" /> Sign out
          </button>
        </div>
      </div>
      {children}
    </div>
  );
}
