import React from "react";
import Link from "next/link";
import { BRANDS } from "@/lib/constants";
import { ArrowRight } from "lucide-react";

export function BrandLogosSection() {
  return (
    <section className="py-12 bg-white border-y border-[#E1DED7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-baseline justify-between mb-8">
          <div>
            <span className="text-xs font-bold tracking-[0.2em] text-[#B39463] uppercase">
              Premier Automotive Marques
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-[#111111] mt-1">
              Browse by Brand
            </h3>
          </div>
          <Link
            href="/brands"
            className="text-xs font-semibold text-[#111111] hover:text-[#B39463] flex items-center gap-1 transition-colors mt-2 sm:mt-0"
          >
            <span>View all brands</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-3">
          {BRANDS.map((brand) => (
            <Link
              key={brand.slug}
              href={`/showroom?brand=${encodeURIComponent(brand.name)}`}
              className="bg-[#F7F6F2] hover:bg-[#111111] text-[#111111] hover:text-white border border-[#E1DED7] rounded-2xl p-4 text-center transition-all duration-200 group flex flex-col items-center justify-center min-h-[85px]"
            >
              <span className="font-bold text-xs uppercase tracking-wider group-hover:text-white transition-colors">
                {brand.name}
              </span>
              <span className="text-[10px] text-[#777777] group-hover:text-[#B39463] mt-1">
                Showroom Inventory
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
