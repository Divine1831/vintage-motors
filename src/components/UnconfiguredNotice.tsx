import Link from "next/link";
import { Database, ShieldAlert } from "lucide-react";
import { missingSupabaseEnv } from "@/lib/supabase/config";

interface UnconfiguredNoticeProps {
  title?: string;
  message?: string;
}

/**
 * Rendered when the Supabase project has not been wired up yet.
 * Never invents inventory — it explains exactly what must be configured.
 */
export function UnconfiguredNotice({
  title = "Supabase is not connected yet",
  message
}: UnconfiguredNoticeProps) {
  const missing = missingSupabaseEnv();

  return (
    <section className="py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-[#E1DED7] shadow-sm p-8 sm:p-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-11 h-11 rounded-2xl bg-[#F0EFEA] flex items-center justify-center">
              <Database className="w-5 h-5 text-[#B39463]" />
            </span>
            <div>
              <h2 className="text-xl font-bold text-[#111111]">{title}</h2>
              <p className="text-xs text-[#777777]">
                Showroom inventory, viewing requests and admin tools run entirely on Supabase.
              </p>
            </div>
          </div>

          <p className="text-sm text-[#555555] leading-relaxed mb-6">
            {message ??
              "Add the Supabase environment variables below to this project, then apply the SQL migrations to create the showroom schema. Until then, vehicle listings are intentionally hidden rather than shown as sample data."}
          </p>

          {missing.length > 0 && (
            <div className="rounded-2xl border border-[#E1DED7] bg-[#F7F6F2] p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B39463] mb-3">
                <ShieldAlert className="w-4 h-4" />
                <span>Required environment variables</span>
              </div>
              <ul className="space-y-2 text-xs font-mono text-[#111111]">
                {missing.map((name) => (
                  <li key={name} className="bg-white border border-[#E1DED7] rounded-lg px-3 py-2">
                    {name}
                    {name === "SUPABASE_SECRET_KEY" && (
                      <span className="ml-2 font-sans text-[#777777] font-sans">(server only)</span>
                    )}
                  </li>
                ))}
              </ul>
              <p className="text-[11px] text-[#666666] mt-4 leading-relaxed">
                SQL schema, row level security policies and seed data live in{" "}
                <code className="bg-white px-1.5 py-0.5 rounded border border-[#E1DED7]">
                  supabase/migrations
                </code>
                . Apply them with the Supabase CLI or paste them into the SQL editor.
              </p>
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center bg-[#111111] hover:bg-[#202020] text-white px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              Contact the showroom
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center bg-white hover:bg-[#EAE8E1] border border-[#E1DED7] text-[#111111] px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              About Vintage Luxury Motors
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
