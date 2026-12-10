"use client";

import React from "react";
import Link from "next/link";
import { formatNaira, formatMileage } from "@/lib/constants";
import { useShowroom, CarSummary } from "@/context/ShowroomContext";
import { CarImage } from "./CarImage";
import { primaryImage } from "@/lib/images";
import { Heart, Scale, Gauge, Fuel, Cog, Calendar, ArrowUpRight } from "lucide-react";

interface VehicleCardProps {
  vehicle: CarSummary;
  viewMode?: "grid" | "list";
  priority?: boolean;
}

export function VehicleCard({ vehicle, viewMode = "grid", priority = false }: VehicleCardProps) {
  const { isInWishlist, toggleWishlist, isInCompare, toggleCompare, openViewingModal } = useShowroom();

  const isFavorited = isInWishlist(vehicle.id);
  const isCompared = isInCompare(vehicle.id);

  if (viewMode === "list") {
    return (
      <div className="bg-white rounded-3xl border border-[#E1DED7] overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row group">
        {/* Image */}
        <div className="relative md:w-2/5 aspect-[16/10] md:aspect-auto overflow-hidden bg-[#EAE8E1]">
          <Link href={`/vehicles/${vehicle.slug}`} className="block w-full h-full">
            <CarImage
              src={primaryImage(vehicle)}
              alt={`${vehicle.year} ${vehicle.title} exterior photograph`}
              fallback="car"
              priority={priority}
              sizes="(max-width: 768px) 100vw, 40vw"
              wrapperClassName="w-full h-full"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </Link>
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            <span className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-sm text-[#111111] text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-sm">
              <span className={`w-1.5 h-1.5 rounded-full ${vehicle.availability === "In stock" ? "bg-emerald-500" : "bg-amber-500"}`} />
              {vehicle.availability}
            </span>
            <span className="bg-[#111111]/85 backdrop-blur-sm text-white text-[11px] font-medium px-2.5 py-1 rounded-full">
              {vehicle.condition}
            </span>
          </div>

          <div className="absolute top-3 right-3 flex items-center space-x-1.5">
            <button
              onClick={() => toggleWishlist(vehicle)}
              className={`p-2 rounded-full backdrop-blur-md transition-colors ${
                isFavorited ? "bg-[#111111] text-red-500" : "bg-white/90 text-[#202020] hover:bg-white"
              }`}
              title={isFavorited ? "Remove from wishlist" : "Add to wishlist"}
              aria-label="Wishlist"
            >
              <Heart className={`w-4 h-4 ${isFavorited ? "fill-red-500 text-red-500" : ""}`} />
            </button>
            <button
              onClick={() => toggleCompare(vehicle)}
              className={`p-2 rounded-full backdrop-blur-md transition-colors ${
                isCompared ? "bg-[#B39463] text-white" : "bg-white/90 text-[#202020] hover:bg-white"
              }`}
              title={isCompared ? "Remove from compare" : "Compare vehicle"}
              aria-label="Compare"
            >
              <Scale className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="p-6 md:w-3/5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-[#777777] mb-1">
              <span className="uppercase tracking-wider font-semibold text-[#B39463]">
                {vehicle.brand}
              </span>
              <span>{vehicle.year} Model</span>
            </div>
            <Link href={`/vehicles/${vehicle.slug}`}>
              <h3 className="text-xl font-bold text-[#111111] group-hover:text-[#B39463] transition-colors">
                {vehicle.title}
              </h3>
            </Link>

            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-[#111111]">
                {formatNaira(vehicle.price)}
              </span>
              <span className="text-xs text-[#777777]">Negotiable · Duty Cleared</span>
            </div>

            {vehicle.monthlyPayment && (
              <p className="mt-1 text-xs text-[#555555]">
                Pay in instalments from <strong className="text-[#111111]">{formatNaira(vehicle.monthlyPayment)}</strong>/month
              </p>
            )}

            {/* Spec grid */}
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-[#F0EFEA] text-xs text-[#555555]">
              <div className="flex items-center gap-1.5">
                <Gauge className="w-3.5 h-3.5 text-[#B39463]" />
                <span>{formatMileage(vehicle.mileage)}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Cog className="w-3.5 h-3.5 text-[#B39463]" />
                <span>{vehicle.transmission}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Fuel className="w-3.5 h-3.5 text-[#B39463]" />
                <span>{vehicle.fuelType}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span>{vehicle.bodyType}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E1DED7] flex items-center gap-3">
            <Link
              href={`/vehicles/${vehicle.slug}`}
              className="flex-1 bg-[#111111] text-white hover:bg-[#202020] text-center py-2.5 rounded-full text-xs font-semibold transition-colors"
            >
              View Full Details
            </Link>
            <button
              onClick={() => openViewingModal(vehicle)}
              className="px-5 py-2.5 rounded-full border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white text-xs font-semibold transition-all"
            >
              Book Viewing
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Standard Grid View Card
  return (
    <div className="bg-white rounded-3xl border border-[#E1DED7] overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col group">
      {/* Top Image Box */}
      <div className="relative aspect-[16/11] overflow-hidden bg-[#EAE8E1]">
        <Link href={`/vehicles/${vehicle.slug}`} className="block w-full h-full">
          <CarImage
            src={primaryImage(vehicle)}
            alt={`${vehicle.year} ${vehicle.title} exterior photograph`}
            fallback="car"
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            wrapperClassName="w-full h-full"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Status badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-sm text-[#111111] text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-sm">
            <span className={`w-1.5 h-1.5 rounded-full ${vehicle.availability === "In stock" ? "bg-emerald-500" : "bg-amber-500"}`} />
            {vehicle.availability}
          </span>
          <span className="bg-[#111111]/85 backdrop-blur-sm text-white text-[11px] font-medium px-2.5 py-1 rounded-full">
            {vehicle.condition}
          </span>
        </div>

        {/* Top Right Wishlist & Compare buttons */}
        <div className="absolute top-3 right-3 flex items-center space-x-1.5">
          <button
            onClick={() => toggleWishlist(vehicle)}
            className={`p-2 rounded-full backdrop-blur-md transition-colors ${
              isFavorited ? "bg-[#111111] text-red-500" : "bg-white/90 text-[#202020] hover:bg-white"
            }`}
            title={isFavorited ? "Remove from wishlist" : "Add to wishlist"}
            aria-label="Wishlist"
          >
            <Heart className={`w-4 h-4 ${isFavorited ? "fill-red-500 text-red-500" : ""}`} />
          </button>
          <button
            onClick={() => toggleCompare(vehicle)}
            className={`p-2 rounded-full backdrop-blur-md transition-colors ${
              isCompared ? "bg-[#B39463] text-white" : "bg-white/90 text-[#202020] hover:bg-white"
            }`}
            title={isCompared ? "Remove from compare" : "Compare vehicle"}
            aria-label="Compare"
          >
            <Scale className="w-4 h-4" />
          </button>
        </div>

        {/* Bottom Tag */}
        <div className="absolute bottom-2.5 left-3">
          <span className="bg-black/60 backdrop-blur-md text-white text-[10px] px-2 py-0.5 rounded-md">
            {vehicle.year} · {vehicle.bodyType}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#B39463] mb-1">
            {vehicle.brand}
          </p>

          <Link href={`/vehicles/${vehicle.slug}`}>
            <h3 className="text-lg font-bold text-[#111111] group-hover:text-[#B39463] transition-colors leading-snug">
              {vehicle.title}
            </h3>
          </Link>

          {/* Price display */}
          <div className="mt-3">
            <div className="text-xl sm:text-2xl font-bold text-[#111111] tracking-tight">
              {formatNaira(vehicle.price)}
            </div>
            <p className="text-[11px] text-[#777777] mt-0.5">
              Negotiable · 100% duty cleared
            </p>
          </div>

          {/* Installment banner */}
          {vehicle.monthlyPayment && (
            <div className="mt-2.5 bg-[#F7F6F2] py-1.5 px-2.5 rounded-xl border border-[#E1DED7] text-[11px] text-[#555555]">
              Instalments from <strong className="text-[#111111]">{formatNaira(vehicle.monthlyPayment)}</strong>/mo
            </div>
          )}

          {/* Spec details row */}
          <div className="mt-4 pt-3.5 border-t border-[#F0EFEA] grid grid-cols-2 gap-y-2 text-xs text-[#555555]">
            <div className="flex items-center gap-1.5">
              <Gauge className="w-3.5 h-3.5 text-[#B39463] shrink-0" />
              <span className="truncate">{formatMileage(vehicle.mileage)}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Cog className="w-3.5 h-3.5 text-[#B39463] shrink-0" />
              <span className="truncate">{vehicle.transmission}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Fuel className="w-3.5 h-3.5 text-[#B39463] shrink-0" />
              <span className="truncate">{vehicle.fuelType}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="truncate text-[#777777]">{vehicle.engine.split("(")[0]}</span>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="mt-5 pt-3.5 border-t border-[#E1DED7] flex items-center gap-2">
          <Link
            href={`/vehicles/${vehicle.slug}`}
            className="flex-1 bg-[#111111] hover:bg-[#202020] text-white py-2.5 rounded-full text-xs font-semibold text-center transition-colors flex items-center justify-center gap-1 group-hover:shadow"
          >
            <span>Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <button
            onClick={() => openViewingModal(vehicle)}
            className="px-3.5 py-2.5 rounded-full border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white text-xs font-semibold transition-colors"
          >
            View
          </button>
        </div>
      </div>
    </div>
  );
}
