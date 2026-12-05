
"use client";

import { useState } from "react";
import Image from "next/image";

export function FeaturedCarPopup() {
  const [open, setOpen] = useState(true);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl">
        <button
          onClick={() => setOpen(false)}
          aria-label="Close popup"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-2xl text-white hover:bg-black"
        >
          ×
        </button>

        <div className="relative h-64 sm:h-80">
          <img
            src="https://images.pexels.com/photos/1005632/pexels-photo-1005632.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=1800"
            alt="Featured Lexus RX 350"
            className="h-full w-full object-cover"
          />
          <div className="absolute left-4 top-4 rounded-full bg-[#B39463] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white">
            Featured Arrival
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B39463]">
            Vintage Luxury Motors
          </p>

          <h2 className="mt-2 text-2xl font-extrabold text-[#111111] sm:text-3xl">
            2021 Lexus RX 350 F-Sport AWD
          </h2>

          <p className="mt-3 text-2xl font-extrabold text-[#111111]">
            ₦68,000,000
          </p>

          <p className="mt-2 text-sm text-emerald-700">
            ✓ 100% Duty Cleared
          </p>

          <a
            href="/showroom"
            className="mt-6 flex w-full items-center justify-center rounded-full bg-[#111111] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#B39463]"
          >
            Explore This Vehicle →
          </a>
        </div>
      </div>
    </div>
  );
}
