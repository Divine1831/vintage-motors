"use client";

import React from "react";
import Link from "next/link";
import { useShowroom } from "@/context/ShowroomContext";
import { ArrowRight, ShieldCheck, Calendar, Sparkles } from "lucide-react";
import { VehicleImage } from "@/components/VehicleImage";
import { VEHICLE_GALLERIES } from "@/lib/vehicle-images";

export function HeroSection() {
  const { openViewingModal } = useShowroom();

  return (
    <section className="pt-8 sm:pt-12 pb-16 bg-[#F7F6F2] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Top Headline Row matching Screenshot #1 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10 sm:mb-14">
          <div className="lg:col-span-7">
            <span className="text-xs sm:text-sm font-bold tracking-[0.2em] text-[#B39463] uppercase block mb-3">
              About Vintage Luxury Motors
            </span>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-[#111111] tracking-tight leading-[1.04]">
              Good cars. <br />
              Honest dealing.
            </h1>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-end">
            <p className="text-base sm:text-lg text-[#555555] leading-relaxed max-w-xl">
              We bring in clean, inspected luxury and foreign-used cars and sell them the way we'd want to buy one — clear prices, clear papers, no surprises on handover day.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/showroom"
                className="inline-flex items-center gap-2 bg-[#111111] hover:bg-[#202020] text-white px-6 py-3 rounded-full text-sm font-semibold transition-all shadow-md hover:shadow-lg"
              >
                <span>Explore Showroom</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                type="button"
                onClick={() => openViewingModal(null)}
                className="inline-flex items-center gap-2 bg-white hover:bg-[#EAE8E1] text-[#111111] border border-[#E1DED7] px-6 py-3 rounded-full text-sm font-semibold transition-all"
              >
                <Calendar className="w-4 h-4 text-[#B39463]" />
                <span>Book a Viewing</span>
              </button>
            </div>
          </div>
        </div>

        {/* Cinematic Main Vehicle Showcase Image matching Screenshot #1 */}
        <div className="relative rounded-3xl lg:rounded-[36px] overflow-hidden border border-[#E1DED7] shadow-xl aspect-[16/9] sm:aspect-[21/10] bg-[#111111]">
          <VehicleImage
            src={VEHICLE_GALLERIES["lexus-rx-350-f-sport-2021"][0]}
            fallbacks={VEHICLE_GALLERIES["lexus-rx-350-f-sport-2021"].slice(1, 3)}
            brand="Lexus"
            bodyType="SUV"
            alt="White Lexus RX 350 F Sport — featured arrival at Vintage Luxury Motors"
            width={1800}
            ratio={2.1}
            sizes="100vw"
            priority
          />

          {/* Floating Pill Details on Image */}
          <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 bg-white/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-[#E1DED7] shadow-xl max-w-xs sm:max-w-sm hidden sm:block">
            <div className="flex items-center justify-between text-xs text-[#777777] mb-1">
              <span className="font-semibold text-[#B39463] uppercase tracking-wider">Featured Arrival</span>
              <span>Foreign Used</span>
            </div>
            <h4 className="text-base font-bold text-[#111111]">2021 Lexus RX 350 F-Sport AWD</h4>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="text-lg font-extrabold text-[#111111]">₦68,000,000</span>
              <span className="text-xs text-emerald-700 font-medium">● 100% Duty Cleared</span>
            </div>
          </div>

          <div className="absolute top-4 right-4 sm:top-6 sm:right-6 flex items-center gap-2">
            <span className="bg-[#111111]/80 backdrop-blur-md text-white text-xs font-medium px-4 py-1.5 rounded-full border border-white/20">
              Victoria Island Showroom Ready
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
