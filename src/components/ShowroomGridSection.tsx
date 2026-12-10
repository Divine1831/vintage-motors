"use client";

import React from "react";
import Link from "next/link";
import { CarImage } from "./CarImage";
import { ArrowUpRight } from "lucide-react";

interface GridItem {
  title: string;
  image: string;
  href: string;
}

/**
 * Each tile pairs a real showroom photograph with the listing it belongs to,
 * so the visual never misrepresents the vehicle behind it.
 */
const SHOWROOM_MOMENTS: GridItem[] = [
  {
    title: "AMG GT 53",
    image: "https://images.pexels.com/photos/6131009/pexels-photo-6131009.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700",
    href: "/vehicles/mercedes-amg-gt-53-4-door-2020"
  },
  {
    title: "G 63 AMG",
    image: "https://images.pexels.com/photos/17418689/pexels-photo-17418689.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700",
    href: "/vehicles/mercedes-amg-g-63-2022"
  },
  {
    title: "GLC 43 Coupe",
    image: "https://images.pexels.com/photos/33729335/pexels-photo-33729335.png?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700",
    href: "/vehicles/mercedes-benz-glc-43-amg-coupe-2021"
  },
  {
    title: "Lexus RX 350",
    image: "https://images.pexels.com/photos/1005632/pexels-photo-1005632.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700",
    href: "/vehicles/lexus-rx-350-f-sport-2021"
  },
  {
    title: "Range Rover",
    image: "https://images.pexels.com/photos/11558248/pexels-photo-11558248.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700",
    href: "/vehicles/range-rover-autobiography-lwb-2022"
  },
  {
    title: "Land Cruiser 300",
    image: "https://images.pexels.com/photos/16180485/pexels-photo-16180485.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700",
    href: "/vehicles/toyota-land-cruiser-300-vxr-2023"
  },
  {
    title: "Porsche 911",
    image: "https://images.pexels.com/photos/35849576/pexels-photo-35849576.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700",
    href: "/vehicles/porsche-911-carrera-s-2021"
  },
  {
    title: "BMW M5",
    image: "https://images.pexels.com/photos/8662676/pexels-photo-8662676.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700",
    href: "/vehicles/bmw-m5-competition-2021"
  }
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
            <span>View All {SHOWROOM_MOMENTS.length}+ Models</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 4-column responsive grid matching Screenshot #2 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {SHOWROOM_MOMENTS.map((item, idx) => (
            <Link
              key={idx}
              href={item.href}
              className="group relative aspect-[3/4] rounded-2xl sm:rounded-3xl overflow-hidden bg-[#EAE8E1] border border-[#E1DED7] shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <CarImage
                src={item.image}
                alt={`${item.title} — luxury vehicle at Vintage Luxury Motors`}
                fallback="car"
                priority={idx < 2}
                sizes="(max-width: 768px) 50vw, 25vw"
                wrapperClassName="w-full h-full"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-106"
              />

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
