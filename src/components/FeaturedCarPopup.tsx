
"use client";

import { useState } from "react";

export function FeaturedCarPopup() {
  const [open, setOpen] = useState(true);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-black/70 backdrop-blur-sm p-3 sm:p-6">
      <div className="relative my-auto w-full max-w-xl overflow-hidden rounded-2xl sm:rounded-3xl bg-white shadow-2xl">

        {/* Close Button */}
        <button
          onClick={() => setOpen(false)}
          aria-label="Close popup"
          className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-2xl text-white hover:bg-black"
        >
          ×
        </button>

        {/* Vehicle Image */}
        <div className="relative h-44 w-full sm:h-72">
          <img
            src="https://images.pexels.com/photos/1005632/pexels-photo-1005632.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=1800"
            alt="Featured Lexus RX 350"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          <div className="absolute left-3 top-3 rounded-full bg-[#B39463] px-3 py-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-white">
            Featured Arrival
          </div>
        </div>

        {/* Vehicle Details */}
        <div className="p-4 sm:p-7">
          <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#B39463]">
            Vintage Luxury Motors
          </p>

          <h2 className="mt-2 text-xl sm:text-3xl font-extrabold leading-tight text-[#111111]">
            2021 Lexus RX 350 F-Sport AWD
          </h2>

          <p className="mt-3 text-xl sm:text-2xl font-extrabold text-[#111111]">
            ₦68,000,000
          </p>

          <p className="mt-2 text-xs sm:text-sm font-medium text-emerald-700">
            ✓ 100% Duty Cleared
          </p>

          <a
            href="/showroom"
            className="mt-5 flex w-full items-center justify-center rounded-full bg-[#111111] px-4 py-3 sm:py-4 text-xs sm:text-sm font-bold text-white transition hover:bg-[#B39463]"
          >
            Explore This Vehicle →
          </a>

          <button
            onClick={() => setOpen(false)}
            className="mt-3 w-full py-2 text-xs font-medium text-gray-500 hover:text-black"
          >
            Maybe later
          </button>
        </div>
      </div>
    </div>
  );
}
