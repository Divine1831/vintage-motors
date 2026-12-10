import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { getSupabaseAdminClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Luxury Automotive Brands | Vintage Luxury Motors",
  description: "Explore luxury automotive brands available at Vintage Luxury Motors."
};

export default async function BrandsPage() {
  let brands: Array<{id:number;name:string;slug:string;origin:string|null;description:string}> = [];
  try {
    const supabase = getSupabaseAdminClient();
    const { data, error } = await supabase.from("brands").select("id,name,slug,origin,description").eq("is_active",true).order("display_order").order("name");
    if (error) throw error;
    brands = data ?? [];
  } catch (error) {
    console.error("Could not load dynamic brands:", error);
  }

  return <div className="min-h-screen bg-[#F7F6F2] py-8 sm:py-14">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
        <div className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#B39463]"><Sparkles className="h-4 w-4"/> Curated Manufacturers</div>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#111] sm:text-5xl">World-Class Automotive Brands</h1>
        <p className="mt-3 text-sm leading-relaxed text-[#666] sm:text-base">Explore distinguished automotive marques and discover vehicles available through Vintage Luxury Motors.</p>
      </div>
      {brands.length ? <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {brands.map(brand=><article key={brand.id} className="flex flex-col justify-between rounded-3xl border border-[#E1DED7] bg-white p-8 shadow-sm transition-shadow hover:shadow-md">
          <div><div className="mb-4 flex items-center justify-between"><span className="text-[11px] font-bold uppercase tracking-widest text-[#B39463]">{brand.origin || "Luxury marque"}</span><span className="rounded-full bg-[#F7F6F2] px-2.5 py-1 text-xs font-medium text-[#444]">Available brand</span></div>
            <h2 className="mb-2 text-2xl font-bold text-[#111]">{brand.name}</h2><p className="mb-6 text-xs leading-relaxed text-[#666]">{brand.description || `Explore ${brand.name} vehicles in the Vintage Luxury Motors showroom.`}</p></div>
          <div className="border-t border-[#F0EFEA] pt-4"><Link href={`/brands/${brand.slug}`} className="group inline-flex w-full items-center justify-between text-xs font-semibold text-[#111] transition-colors hover:text-[#B39463]"><span>Explore {brand.name} Inventory</span><ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1"/></Link></div>
        </article>)}
      </div> : <div className="rounded-3xl border border-[#E1DED7] bg-white p-10 text-center"><h2 className="text-xl font-bold text-[#111]">Brands are being prepared</h2><p className="mt-2 text-sm text-[#666]">Apply the latest Supabase catalogue migration to load the brand directory.</p></div>}
    </div>
  </div>;
}
