"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useShowroom } from "@/context/ShowroomContext";
import { formatNaira, formatMileage } from "@/lib/constants";
import {
  Scale,
  Trash2,
  Plus,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Calendar
} from "lucide-react";
import { VehicleImage } from "@/components/VehicleImage";

export default function ComparePage() {
  const { compareList, removeFromCompare, clearCompare, openViewingModal } = useShowroom();
  const [highlightDiffs, setHighlightDiffs] = useState(false);

  const attributes = [
    { label: "Price", key: "price", render: (car: any) => formatNaira(car.price) },
    { label: "Monthly Est.", key: "monthlyPayment", render: (car: any) => `${formatNaira(car.monthlyPayment || Math.round(car.price / 24))}/mo` },
    { label: "Model Year", key: "year", render: (car: any) => car.year },
    { label: "Mileage", key: "mileage", render: (car: any) => formatMileage(car.mileage) },
    { label: "Condition", key: "condition", render: (car: any) => car.condition },
    { label: "Engine", key: "engine", render: (car: any) => car.engine },
    { label: "Transmission", key: "transmission", render: (car: any) => car.transmission },
    { label: "Fuel Type", key: "fuelType", render: (car: any) => car.fuelType },
    { label: "Body Type", key: "bodyType", render: (car: any) => car.bodyType },
    { label: "Exterior Colour", key: "exteriorColor", render: (car: any) => car.exteriorColor },
    { label: "Availability", key: "availability", render: (car: any) => car.availability }
  ];

  const hasDifference = (key: string) => {
    if (compareList.length <= 1) return false;
    const firstVal = (compareList[0] as any)[key];
    return compareList.some((c) => (c as any)[key] !== firstVal);
  };

  return (
    <div className="bg-[#F7F6F2] min-h-screen py-8 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-6 border-b border-[#E1DED7]">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold tracking-[0.2em] text-[#B39463] uppercase mb-1">
              <Scale className="w-3.5 h-3.5" />
              <span>Multi-Vehicle Evaluation</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
              Vehicle Comparison
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-[#666666]">
              Compare specifications, engine configurations, and installment options side-by-side. (Up to 3 vehicles)
            </p>
          </div>

          {compareList.length > 0 && (
            <div className="mt-4 sm:mt-0 flex items-center gap-3">
              <label className="flex items-center gap-2 cursor-pointer bg-white px-3.5 py-2 rounded-2xl border border-[#E1DED7] text-xs font-medium text-[#202020]">
                <input
                  type="checkbox"
                  checked={highlightDiffs}
                  onChange={(e) => setHighlightDiffs(e.target.checked)}
                  className="accent-[#111111]"
                />
                <span>Highlight differences</span>
              </label>

              <button
                onClick={clearCompare}
                className="text-xs text-red-600 hover:text-red-700 flex items-center gap-1 font-medium bg-red-50 hover:bg-red-100 px-3 py-2 rounded-2xl border border-red-200 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear All</span>
              </button>
            </div>
          )}
        </div>

        {compareList.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 sm:p-16 text-center border border-[#E1DED7] shadow-sm max-w-2xl mx-auto space-y-4">
            <div className="w-16 h-16 bg-[#F0EFEA] text-[#B39463] rounded-full flex items-center justify-center mx-auto">
              <Scale className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-[#111111]">
              No Vehicles Added to Comparison
            </h3>
            <p className="text-xs sm:text-sm text-[#666666] leading-relaxed">
              Browse our digital showroom and click the scale icon on any luxury vehicle to compare technical specifications, power output, and pricing side-by-side.
            </p>
            <div className="pt-4">
              <Link
                href="/showroom"
                className="inline-flex items-center gap-2 bg-[#111111] hover:bg-[#202020] text-white px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors shadow-md"
              >
                <span>Browse Showroom Inventory</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto pb-6">
            <div className="min-w-[700px] bg-white rounded-3xl border border-[#E1DED7] overflow-hidden shadow-sm">
              {/* Header Row: Vehicle Cards */}
              <div className="grid grid-cols-4 divide-x divide-[#E1DED7] border-b border-[#E1DED7] bg-[#FAFAFA]">
                <div className="p-6 flex flex-col justify-end">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#777777]">
                    Model & Specification
                  </span>
                  <p className="text-xs text-[#999999] mt-1">
                    Select a vehicle row to review verified features.
                  </p>
                </div>

                {/* Compared Cars (1 to 3) */}
                {compareList.map((car) => (
                  <div key={car.id} className="p-5 flex flex-col justify-between">
                    <div>
                      <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-gray-100 mb-3 border border-[#E1DED7]">
                        <VehicleImage
                          src={car.images[0]}
                          fallbacks={car.images.slice(1)}
                          brand={car.brand}
                          bodyType={car.bodyType}
                          alt={`${car.year} ${car.title}`}
                          width={500}
                          ratio={1.6}
                          sizes="(max-width: 768px) 33vw, 300px"
                        />
                        <button
                          onClick={() => removeFromCompare(car.id)}
                          className="absolute top-2 right-2 p-1.5 bg-black/60 hover:bg-black text-white rounded-full transition-colors"
                          title="Remove from comparison"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="text-[10px] font-bold tracking-wider uppercase text-[#B39463]">
                        {car.brand}
                      </span>
                      <h4 className="text-sm font-bold text-[#111111] leading-tight mt-0.5">
                        {car.title}
                      </h4>
                      <p className="text-base font-black text-[#111111] mt-1">
                        {formatNaira(car.price)}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-col gap-2">
                      <Link
                        href={`/vehicles/${car.slug}`}
                        className="bg-[#111111] hover:bg-[#202020] text-white py-2 rounded-full text-xs font-semibold text-center transition-colors"
                      >
                        View Full Details
                      </Link>
                      <button
                        onClick={() => openViewingModal(car)}
                        className="border border-[#111111] hover:bg-[#111111] hover:text-white text-[#111111] py-1.5 rounded-full text-xs font-medium transition-colors"
                      >
                        Book Viewing
                      </button>
                    </div>
                  </div>
                ))}

                {/* Empty Slot if less than 3 */}
                {Array.from({ length: 3 - compareList.length }).map((_, i) => (
                  <div
                    key={i}
                    className="p-8 flex flex-col items-center justify-center text-center border-dashed border-2 border-[#E1DED7] m-4 rounded-3xl"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#F0EFEA] flex items-center justify-center text-[#777777] mb-3">
                      <Plus className="w-5 h-5" />
                    </div>
                    <p className="text-xs font-semibold text-[#111111]">
                      Add Vehicle {compareList.length + i + 1}
                    </p>
                    <p className="text-[11px] text-[#777777] mt-1 mb-3">
                      Add another vehicle to compare side-by-side.
                    </p>
                    <Link
                      href="/showroom"
                      className="text-xs bg-white border border-[#E1DED7] text-[#111111] hover:bg-[#111111] hover:text-white px-4 py-1.5 rounded-full font-medium transition-colors"
                    >
                      Browse Showroom
                    </Link>
                  </div>
                ))}
              </div>

              {/* Specification Comparison Rows */}
              <div className="divide-y divide-[#E1DED7] text-xs">
                {attributes.map((attr) => {
                  const isDiff = highlightDiffs && hasDifference(attr.key);
                  return (
                    <div
                      key={attr.key}
                      className={`grid grid-cols-4 divide-x divide-[#E1DED7] transition-colors ${
                        isDiff ? "bg-amber-50/70" : "hover:bg-[#F9F9F8]"
                      }`}
                    >
                      <div className="p-4 font-semibold text-[#444444] flex items-center justify-between">
                        <span>{attr.label}</span>
                        {isDiff && (
                          <span className="text-[10px] text-amber-700 bg-amber-100 px-1.5 py-0.5 rounded font-medium">
                            Differs
                          </span>
                        )}
                      </div>

                      {compareList.map((car) => (
                        <div key={car.id} className="p-4 text-[#111111] font-medium flex items-center">
                          {attr.render(car)}
                        </div>
                      ))}

                      {Array.from({ length: 3 - compareList.length }).map((_, i) => (
                        <div key={i} className="p-4 text-[#AAAAAA] italic">
                          —
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
