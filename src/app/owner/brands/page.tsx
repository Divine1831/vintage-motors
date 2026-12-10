"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, Plus, RefreshCw, Trash2, Power, Tag } from "lucide-react";

type Brand = { id:number; name:string; slug:string; origin:string|null; description:string; is_active:boolean; display_order:number };

export default function OwnerBrandsPage() {
  const [brands,setBrands] = useState<Brand[]>([]);
  const [name,setName] = useState("");
  const [origin,setOrigin] = useState("");
  const [description,setDescription] = useState("");
  const [loading,setLoading] = useState(true);
  const [saving,setSaving] = useState(false);
  const [error,setError] = useState("");

  async function load() {
    setLoading(true); setError("");
    try {
      const response = await fetch("/api/brands");
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.error || "Could not load brands.");
      setBrands(data.brands || []);
    } catch(e) { setError(e instanceof Error ? e.message : "Could not load brands."); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  async function addBrand(e:FormEvent) {
    e.preventDefault(); setSaving(true); setError("");
    try {
      const response = await fetch("/api/brands",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name,origin,description})});
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.error || "Could not add brand.");
      setName(""); setOrigin(""); setDescription(""); await load();
    } catch(e) { setError(e instanceof Error ? e.message : "Could not add brand."); }
    finally { setSaving(false); }
  }

  async function toggle(brand:Brand) {
    const response = await fetch("/api/brands",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:brand.id,is_active:!brand.is_active})});
    const data=await response.json();
    if (!response.ok || !data.success) { setError(data.error || "Could not update brand."); return; }
    await load();
  }
  async function remove(brand:Brand) {
    if (!confirm(`Delete ${brand.name}? This may be blocked if vehicles still use this brand.`)) return;
    const response=await fetch(`/api/brands?id=${brand.id}`,{method:"DELETE"});
    const data=await response.json();
    if (!response.ok || !data.success) { setError(data.error || "Could not delete brand."); return; }
    await load();
  }

  return <main className="min-h-screen bg-[#F7F6F2] px-4 py-8 sm:px-8">
    <div className="mx-auto max-w-6xl">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div><Link href="/admin" className="mb-3 inline-flex items-center gap-2 text-xs font-semibold text-[#777] hover:text-black"><ArrowLeft size={15}/> Back to dashboard</Link>
          <p className="text-[11px] font-bold uppercase tracking-[.22em] text-[#B39463]">Vintage Luxury Motors · Owner Portal</p>
          <h1 className="mt-2 text-3xl font-bold text-[#111]">Brand management</h1>
          <p className="mt-1 text-sm text-[#666]">Create and manage the brands shown in your public showroom.</p></div>
        <button onClick={load} className="inline-flex items-center gap-2 rounded-xl border border-[#E1DED7] bg-white px-4 py-3 text-sm"><RefreshCw size={15}/> Refresh</button>
      </div>
      {error && <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</div>}
      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <form onSubmit={addBrand} className="h-fit rounded-3xl border border-[#E1DED7] bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-2"><Plus className="text-[#B39463]"/><h2 className="font-bold text-[#111]">Add a brand</h2></div>
          <label className="mb-2 block text-xs font-semibold text-[#555]">Brand name</label>
          <input required value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Aston Martin" className="mb-4 w-full rounded-xl border border-[#E1DED7] bg-[#FAF9F6] px-4 py-3 text-sm outline-none focus:border-[#B39463]"/>
          <label className="mb-2 block text-xs font-semibold text-[#555]">Country of origin</label>
          <input value={origin} onChange={e=>setOrigin(e.target.value)} placeholder="e.g. United Kingdom" className="mb-4 w-full rounded-xl border border-[#E1DED7] bg-[#FAF9F6] px-4 py-3 text-sm outline-none focus:border-[#B39463]"/>
          <label className="mb-2 block text-xs font-semibold text-[#555]">Description</label>
          <textarea rows={4} value={description} onChange={e=>setDescription(e.target.value)} placeholder="Short brand description..." className="mb-5 w-full rounded-xl border border-[#E1DED7] bg-[#FAF9F6] px-4 py-3 text-sm outline-none focus:border-[#B39463]"/>
          <button disabled={saving} className="w-full rounded-xl bg-[#111] px-4 py-3 text-sm font-semibold text-white hover:bg-[#333] disabled:opacity-50">{saving?"Saving...":"Create brand"}</button>
        </form>
        <section className="rounded-3xl border border-[#E1DED7] bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center justify-between"><div className="flex items-center gap-2"><Tag className="text-[#B39463]"/><h2 className="font-bold text-[#111]">Your brands</h2></div><span className="rounded-full bg-[#F7F6F2] px-3 py-1 text-xs text-[#666]">{brands.length} brands</span></div>
          {loading ? <p className="py-12 text-center text-sm text-[#777]">Loading brands...</p> : brands.length===0 ? <p className="py-12 text-center text-sm text-[#777]">No brands found. Apply migration 0005_dynamic_catalogue.sql.</p> :
            <div className="divide-y divide-[#F0EFEA]">{brands.map(brand=><div key={brand.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
              <div><p className="font-semibold text-[#111]">{brand.name}</p><p className="mt-1 text-xs text-[#888]">{brand.origin || "Origin not set"} · /brands/{brand.slug}</p>{brand.description && <p className="mt-1 max-w-xl text-xs text-[#666]">{brand.description}</p>}</div>
              <div className="flex items-center gap-2"><span className={`rounded-full px-3 py-1 text-[10px] font-bold ${brand.is_active?"bg-emerald-50 text-emerald-700":"bg-gray-100 text-gray-500"}`}>{brand.is_active?"ACTIVE":"HIDDEN"}</span><button onClick={()=>toggle(brand)} title="Toggle visibility" className="rounded-lg border border-[#E1DED7] p-2"><Power size={15}/></button><button onClick={()=>remove(brand)} title="Delete brand" className="rounded-lg border border-red-100 p-2 text-red-600"><Trash2 size={15}/></button></div>
            </div>)}</div>}
        </section>
      </div>
    </div>
  </main>;
}
