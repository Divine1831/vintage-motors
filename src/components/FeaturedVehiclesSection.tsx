"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CarSummary } from "@/context/ShowroomContext";
import { VehicleCard } from "./VehicleCard";
import { ArrowRight, Sparkles } from "lucide-react";

interface FeaturedVehiclesSectionProps {
  vehicles: CarSummary[];
}

export function FeaturedVehiclesSection({ vehicles }: FeaturedVehiclesSectionProps) {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { label: "All Vehicles", id: "all" },
    { label: "Luxury SUVs", id: "SUV" },
    { label: "Coupes", id: "Coupe" },
    { label: "Executive Sedans", id: "Sedan" },
    { label: "Sports Cars", id: "Sports car" }
  ];

  const filtered = activeCategory === "all"
    ? vehicles
    : vehicles.filter((v) => v.bodyType.toLowerCase().includes(activeCategory.toLowerCase()));

  return (
    <section className="py-16 sm:py-20 bg-[#F7F6F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold tracking-[0.2em] text-[#B39463] uppercase mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Available Showroom Inventory</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
              Featured Luxury Listings
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="mt-4 md:mt-0 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`text-xs font-semibold px-4 py-2 rounded-full transition-all duration-200 border ${
                  activeCategory === cat.id
                    ? "bg-[#111111] text-white border-[#111111] shadow-sm"
                    : "bg-white text-[#555555] border-[#E1DED7] hover:border-[#111111] hover:text-[#111111]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Vehicles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filtered.slice(0, 6).map((car, index) => (
            <VehicleCard key={car.id} vehicle={car} priority={index < 3} />
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-12 text-center">
          <Link
            href="/showroom"
            className="inline-flex items-center gap-2.5 bg-[#111111] hover:bg-[#202020] text-white px-8 py-3.5 rounded-full text-sm font-semibold transition-all shadow-md hover:shadow-xl hover:gap-3.5"
          >
            <span>Explore Entire Showroom Inventory</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
