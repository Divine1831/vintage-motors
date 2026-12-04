"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Truck, CreditCard, Sparkles } from "lucide-react";

export function AnnouncementBar() {
  return (
    <div className="bg-[#111111] text-[#F0EFEA] border-b border-[#222222] text-[12px] md:text-[13px] py-2 px-4 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="hidden lg:flex items-center space-x-2 text-xs text-[#B39463]">
          <Sparkles className="w-3.5 h-3.5 text-[#B39463]" />
          <span className="tracking-wider uppercase font-medium">Victoria Island Flagship Showroom</span>
        </div>

        <div className="flex-1 flex items-center justify-center space-x-3 md:space-x-8 text-center text-[#E1DED7]">
          <span className="flex items-center gap-1.5">
            <Truck className="w-3.5 h-3.5 text-[#B39463] hidden sm:inline" />
            <span><strong className="font-semibold text-white">Nationwide delivery</strong> on every car</span>
          </span>
          <span className="text-[#555555]">·</span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#B39463] hidden sm:inline" />
            <span>Every car <strong className="font-semibold text-white">inspected</strong> before listing</span>
          </span>
          <span className="text-[#555555]">·</span>
          <span className="flex items-center gap-1.5">
            <CreditCard className="w-3.5 h-3.5 text-[#B39463] hidden sm:inline" />
            <span>Pay in <strong className="font-semibold text-white">instalments</strong> available</span>
          </span>
        </div>

        <div className="hidden lg:flex items-center space-x-3 text-xs text-[#E1DED7]">
          <span>Mon – Sat: 9:00am – 6:00pm</span>
        </div>
      </div>
    </div>
  );
}
