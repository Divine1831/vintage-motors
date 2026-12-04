"use client";

import React from "react";
import { useShowroom } from "@/context/ShowroomContext";
import { ArrowRight, Compass } from "lucide-react";

export function CarFinderBanner() {
  const { openFinderModal } = useShowroom();

  return (
    <section className="py-8 bg-[#F7F6F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#B38D56] via-[#B39463] to-[#9E7B48] p-8 sm:p-12 lg:p-14 text-white shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Subtle background glow */}
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-white/10 blur-3xl pointer-events-none" />

          <div className="max-w-xl z-10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Can't see the car you want? <br className="hidden sm:inline" />
              We'll find it.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/90">
              Through our global auction networks in Dubai, Germany, and North America, we source bespoke luxury specifications with verified mileage and clean customs paperwork.
            </p>
          </div>

          <div className="z-10 shrink-0">
            <button
              onClick={openFinderModal}
              className="inline-flex items-center gap-2.5 bg-[#111111] hover:bg-[#202020] text-white px-7 py-3.5 rounded-full font-semibold text-sm transition-all shadow-md hover:shadow-xl hover:gap-3.5 group"
            >
              <span>Request a car</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
