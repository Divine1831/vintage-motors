"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useShowroom } from "@/context/ShowroomContext";
import { VehicleCard } from "@/components/VehicleCard";
import { Heart, Trash2, ArrowRight, Share2, Scale } from "lucide-react";

export default function WishlistPage() {
  const { wishlist, clearWishlist } = useShowroom();
  const [copied, setCopied] = useState(false);

  const handleShareWishlist = () => {
    if (typeof window !== "undefined") {
      const url = window.location.href;
      navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="bg-[#F7F6F2] min-h-screen py-8 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-6 border-b border-[#E1DED7]">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold tracking-[0.2em] text-[#B39463] uppercase mb-1">
              <Heart className="w-3.5 h-3.5 fill-[#B39463]" />
              <span>Personal Garage</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
              Saved Vehicles
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-[#666666]">
              Keep track of your top candidates for test drives, price reviews, and private viewing appointments.
            </p>
          </div>

          {wishlist.length > 0 && (
            <div className="mt-4 sm:mt-0 flex items-center gap-3">
              <button
                onClick={handleShareWishlist}
                className="bg-white hover:bg-[#EAE8E1] text-[#111111] px-4 py-2 rounded-2xl border border-[#E1DED7] text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{copied ? "Link Copied!" : "Share Garage"}</span>
              </button>

              <Link
                href="/compare"
                className="bg-[#111111] hover:bg-[#202020] text-white px-4 py-2 rounded-2xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <Scale className="w-3.5 h-3.5" />
                <span>Compare Vehicles</span>
              </Link>

              <button
                onClick={clearWishlist}
                className="text-xs text-red-600 hover:text-red-700 flex items-center gap-1 font-medium bg-red-50 hover:bg-red-100 px-3.5 py-2 rounded-2xl border border-red-200 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear Garage</span>
              </button>
            </div>
          )}
        </div>

        {wishlist.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 sm:p-16 text-center border border-[#E1DED7] shadow-sm max-w-xl mx-auto space-y-4">
            <div className="w-16 h-16 bg-[#F0EFEA] text-red-400 rounded-full flex items-center justify-center mx-auto">
              <Heart className="w-8 h-8 fill-red-400" />
            </div>
            <h3 className="text-2xl font-bold text-[#111111]">
              Your Saved Garage is Empty
            </h3>
            <p className="text-xs sm:text-sm text-[#666666] leading-relaxed">
              Click the heart icon on any vehicle card in our showroom to save it here for fast access and side-by-side comparison.
            </p>
            <div className="pt-4">
              <Link
                href="/showroom"
                className="inline-flex items-center gap-2 bg-[#111111] hover:bg-[#202020] text-white px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors shadow-md"
              >
                <span>Explore Showroom Inventory</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlist.map((car) => (
              <VehicleCard key={car.id} vehicle={car} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
