import Link from "next/link";
import { notFound } from "next/navigation";
import { getSupabaseAdminClient } from "@/lib/supabase/server";
import { listVehicles } from "@/lib/data/vehicles";
import { VehicleCard } from "@/components/VehicleCard";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{slug:string}> }) {
  const {slug}=await params;
  const supabase=getSupabaseAdminClient();
  const {data}=await supabase.from("brands").select("name,description").eq("slug",slug).eq("is_active",true).maybeSingle();
  return {title:data ? `${data.name} Vehicles | Vintage Luxury Motors` : "Brand | Vintage Luxury Motors",description:data?.description || "Explore vehicles at Vintage Luxury Motors."};
}

export default async function BrandInventoryPage({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params;
  const supabase=getSupabaseAdminClient();
  const {data:brand,error}=await supabase.from("brands").select("id,name,description,origin").eq("slug",slug).eq("is_active",true).maybeSingle();
  if(error || !brand) notFound();
  const vehicles=await listVehicles({brand:brand.name,sort:"newest"});
  return <main className="min-h-screen bg-[#F7F6F2] py-10 sm:py-16"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <Link href="/brands" className="text-xs font-semibold text-[#B39463] hover:underline">← All brands</Link>
    <div className="mb-10 mt-5"><p className="text-xs font-bold uppercase tracking-[.2em] text-[#B39463]">{brand.origin || "Vintage Luxury Motors"}</p><h1 className="mt-2 text-4xl font-extrabold text-[#111]">{brand.name}</h1><p className="mt-3 max-w-2xl text-sm text-[#666]">{brand.description || `Explore available ${brand.name} vehicles.`}</p></div>
    {vehicles.length ? <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">{vehicles.map(car=><VehicleCard key={car.id} vehicle={car}/>)}</div> : <div className="rounded-3xl border border-[#E1DED7] bg-white p-10 text-center"><h2 className="text-xl font-bold text-[#111]">No vehicles listed yet</h2><p className="mt-2 text-sm text-[#666]">Check back soon for available {brand.name} vehicles.</p></div>}
  </div></main>;
}
