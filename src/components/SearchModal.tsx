"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useShowroom } from "@/context/ShowroomContext";
import { BRANDS } from "@/lib/constants";
import { Search, X, ArrowRight, Sparkles } from "lucide-react";

export function SearchModal() {
  const router = useRouter();
  const { isSearchOpen, closeSearch } = useShowroom();
  const [query, setQuery] = useState("");

  if (!isSearchOpen) return null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    closeSearch();
    router.push(`/showroom?q=${encodeURIComponent(query.trim())}`);
  };

  const handleSelectBrand = (brandName: string) => {
    closeSearch();
    router.push(`/showroom?brand=${encodeURIComponent(brandName)}`);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-start justify-center pt-20 px-4">
      <div className="relative bg-[#F7F6F2] rounded-3xl max-w-2xl w-full border border-[#E1DED7] shadow-2xl p-6 sm:p-8 overflow-hidden text-[#111111] animate-in fade-in slide-in-from-top-4 duration-200">
        <button
          onClick={closeSearch}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-[#EAE8E1] text-[#202020] transition-colors"
          aria-label="Close search"
        >
          <X className="w-5 h-5" />
        </button>

        <form onSubmit={handleSearch} className="mb-6">
          <div className="flex items-center space-x-2 text-[11px] font-bold tracking-[0.2em] text-[#B39463] uppercase mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Search Luxury Inventory</span>
          </div>

          <div className="relative flex items-center">
            <Search className="w-5 h-5 absolute left-4 text-[#777777]" />
            <input
              type="text"
              autoFocus
              placeholder="Search by model, year, AMG, V8, Coupe, Lexus..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-white border border-[#E1DED7] rounded-2xl pl-12 pr-28 py-3.5 text-sm text-[#111111] placeholder-[#888888] focus:outline-none focus:border-[#111111] shadow-inner"
            />
            <button
              type="submit"
              className="absolute right-2 bg-[#111111] hover:bg-[#202020] text-white px-4 py-2 rounded-xl text-xs font-medium transition-colors"
            >
              Search
            </button>
          </div>
        </form>

        <div className="space-y-4">
          <div>
            <p className="text-[11px] uppercase tracking-wider font-semibold text-[#777777] mb-2.5">
              Popular Marques
            </p>
            <div className="flex flex-wrap gap-2">
              {BRANDS.slice(0, 7).map((b) => (
                <button
                  key={b.slug}
                  onClick={() => handleSelectBrand(b.name)}
                  className="bg-white hover:bg-[#111111] hover:text-white border border-[#E1DED7] px-3.5 py-1.5 rounded-full text-xs font-medium text-[#202020] transition-all"
                >
                  {b.name}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-[#E1DED7]">
            <p className="text-[11px] uppercase tracking-wider font-semibold text-[#777777] mb-2.5">
              Curated Collections
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <button
                onClick={() => {
                  closeSearch();
                  router.push("/showroom?bodyType=SUV");
                }}
                className="flex items-center justify-between p-2.5 rounded-xl bg-white hover:bg-[#EAE8E1] border border-[#E1DED7] text-left transition-colors"
              >
                <span className="font-medium text-[#111111]">Luxury SUVs</span>
                <ArrowRight className="w-4 h-4 text-[#777777]" />
              </button>
              <button
                onClick={() => {
                  closeSearch();
                  router.push("/showroom?bodyType=Coupe");
                }}
                className="flex items-center justify-between p-2.5 rounded-xl bg-white hover:bg-[#EAE8E1] border border-[#E1DED7] text-left transition-colors"
              >
                <span className="font-medium text-[#111111]">Coupes & Gran Coupes</span>
                <ArrowRight className="w-4 h-4 text-[#777777]" />
              </button>
              <button
                onClick={() => {
                  closeSearch();
                  router.push("/showroom?condition=Brand new");
                }}
                className="flex items-center justify-between p-2.5 rounded-xl bg-white hover:bg-[#EAE8E1] border border-[#E1DED7] text-left transition-colors"
              >
                <span className="font-medium text-[#111111]">Brand New Imports</span>
                <ArrowRight className="w-4 h-4 text-[#777777]" />
              </button>
              <button
                onClick={() => {
                  closeSearch();
                  router.push("/showroom?filter=new");
                }}
                className="flex items-center justify-between p-2.5 rounded-xl bg-white hover:bg-[#EAE8E1] border border-[#E1DED7] text-left transition-colors"
              >
                <span className="font-medium text-[#111111]">Latest Arrivals (This Week)</span>
                <ArrowRight className="w-4 h-4 text-[#777777]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
