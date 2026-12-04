"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { VehicleImage } from "@/components/VehicleImage";
import { VEHICLE_GALLERIES } from "@/lib/vehicle-images";

interface GridItem {
  title: string;
  image: string;
  href: string;
}

const pick = (slug: string, title: string, i = 0): GridItem => ({
  title,
  image: VEHICLE_GALLERIES[slug][i],
  href: `/vehicles/${slug}`
});

// Every tile is a real listing, shown with that listing's own gallery photo.
const SHOWROOM_MOMENTS: GridItem[] = [
  pick("mercedes-amg-g-63-2022", "G 63 AMG"),
  pick("mercedes-amg-gt-53-4-door-2020", "AMG GT 53 4-Door"),
  pick("mercedes-benz-glc-43-amg-coupe-2021", "GLC 43 Coupe"),
  pick("porsche-911-carrera-s-2021", "Porsche 911 Carrera S"),
  pick("lexus-is-350-f-sport-2021", "Lexus IS 350 F Sport"),
  pick("range-rover-autobiography-lwb-2022", "Range Rover Autobiography"),
  pick("lexus-rx-350-f-sport-2021", "Lexus RX 350 F Sport"),
  pick("toyota-land-cruiser-300-vxr-2023", "Land Cruiser 300 VXR")
];

export function ShowroomGridSection() {
  return (
    <section className="py-14 bg-[#F7F6F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8">
          <div>
            <span className="text-xs font-bold tracking-[0.2em] text-[#B39463] uppercase">
              Curated Selection
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] mt-1">
              Handpicked Deliveries & Arrivals
            </h2>
          </div>
          <Link
            href="/showroom"
            className="mt-3 sm:mt-0 inline-flex items-center gap-1.5 text-xs font-semibold text-[#111111] hover:text-[#B39463] transition-colors"
          >
            <span>View full showroom</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 4-column responsive grid matching Screenshot #2 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {SHOWROOM_MOMENTS.map((item, idx) => (
            <Link
              key={idx}
              href={item.href}
              className="group relative aspect-[3/4] rounded-2xl sm:rounded-3xl overflow-hidden bg-gray-200 border border-[#E1DED7] shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <span className="absolute inset-0">
                <VehicleImage src={item.image} alt={`${item.title} at Vintage Luxury Motors`} width={700} ratio={3 / 4} sizes="(max-width: 768px) 50vw, 25vw" />
              </span>

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

              {/* Bottom pill badge matching screenshot */}
              <div className="absolute bottom-3 left-3 z-10">
                <span className="bg-white/95 backdrop-blur-md text-[#111111] text-[11px] font-semibold px-3 py-1 rounded-full shadow-md group-hover:bg-[#111111] group-hover:text-white transition-colors">
                  {item.title}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
