"use client";

import React, { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { CarSummary, useShowroom } from "@/context/ShowroomContext";
import { VehicleCard } from "@/components/VehicleCard";
import { BRANDS } from "@/lib/constants";
import {
  Search,
  SlidersHorizontal,
  X,
  LayoutGrid,
  List,
  RotateCcw,
  Sparkles,
  ArrowRight
} from "lucide-react";

interface ShowroomClientProps {
  initialCars: CarSummary[];
  loadError?: string | null;
}

export function ShowroomClient({ initialCars, loadError }: ShowroomClientProps) {
  const searchParams = useSearchParams();
  const { openFinderModal } = useShowroom();

  // Initial params
  const initialBrand = searchParams.get("brand") || "all";
  const initialBody = searchParams.get("bodyType") || "all";
  const initialCondition = searchParams.get("condition") || "all";
  const initialQuery = searchParams.get("q") || "";
  const filterNew = searchParams.get("filter") === "new";

  // Filter States
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedBrand, setSelectedBrand] = useState(initialBrand);
  const [selectedBody, setSelectedBody] = useState(initialBody);
  const [selectedCondition, setSelectedCondition] = useState(initialCondition);
  const [selectedFuel, setSelectedFuel] = useState("all");
  const [selectedTransmission, setSelectedTransmission] = useState("all");
  const [maxPrice, setMaxPrice] = useState<number>(350000000);
  const [sortBy, setSortBy] = useState(filterNew ? "newest" : "newest");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Available unique brands & body types from inventory
  const uniqueBrands = useMemo(() => {
    const list = Array.from(new Set(initialCars.map((c) => c.brand)));
    return ["all", ...list];
  }, [initialCars]);

  const uniqueBodyTypes = useMemo(() => {
    const list = Array.from(new Set(initialCars.map((c) => c.bodyType)));
    return ["all", ...list];
  }, [initialCars]);

  // Filter & Sort Logic
  const filteredCars = useMemo(() => {
    return initialCars
      .filter((car) => {
        // Brand
        if (selectedBrand !== "all" && car.brand.toLowerCase() !== selectedBrand.toLowerCase()) {
          return false;
        }

        // Body Type
        if (selectedBody !== "all" && !car.bodyType.toLowerCase().includes(selectedBody.toLowerCase())) {
          return false;
        }

        // Condition
        if (selectedCondition !== "all" && car.condition.toLowerCase() !== selectedCondition.toLowerCase()) {
          return false;
        }

        // Fuel
        if (selectedFuel !== "all" && car.fuelType.toLowerCase() !== selectedFuel.toLowerCase()) {
          return false;
        }

        // Transmission
        if (selectedTransmission !== "all" && car.transmission.toLowerCase() !== selectedTransmission.toLowerCase()) {
          return false;
        }

        // Price
        if (car.price > maxPrice) {
          return false;
        }

        // Search Query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTitle = car.title.toLowerCase().includes(q);
          const matchBrand = car.brand.toLowerCase().includes(q);
          const matchModel = car.model.toLowerCase().includes(q);
          const matchEngine = car.engine.toLowerCase().includes(q);
          const matchYear = car.year.toString().includes(q);
          if (!matchTitle && !matchBrand && !matchModel && !matchEngine && !matchYear) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        if (sortBy === "year-desc") return b.year - a.year;
        if (sortBy === "mileage-asc") return a.mileage - b.mileage;
        return b.id - a.id; // default newest
      });
  }, [
    initialCars,
    selectedBrand,
    selectedBody,
    selectedCondition,
    selectedFuel,
    selectedTransmission,
    maxPrice,
    searchQuery,
    sortBy
  ]);

  const resetFilters = () => {
    setSelectedBrand("all");
    setSelectedBody("all");
    setSelectedCondition("all");
    setSelectedFuel("all");
    setSelectedTransmission("all");
    setMaxPrice(350000000);
    setSearchQuery("");
    setSortBy("newest");
  };

  const hasActiveFilters =
    selectedBrand !== "all" ||
    selectedBody !== "all" ||
    selectedCondition !== "all" ||
    selectedFuel !== "all" ||
    selectedTransmission !== "all" ||
    maxPrice < 350000000 ||
    searchQuery.trim() !== "";

  return (
    <div className="bg-[#F7F6F2] min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Title Bar */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 text-xs font-bold tracking-[0.2em] text-[#B39463] uppercase mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Victoria Island Automotive Inventory</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#111111] tracking-tight">
            Digital Showroom
          </h1>
          <p className="mt-2 text-sm text-[#666666] max-w-2xl">
            Explore our curated fleet of luxury sedans, premium SUVs, sports coupes, and exotic performance vehicles. Every vehicle has verified customs documentation and full mechanical inspection reports.
          </p>
        </div>

        {/* Top Control Bar (Search, Filter toggle, Sort, Grid/List) */}
        <div className="bg-white rounded-3xl p-4 sm:p-5 border border-[#E1DED7] mb-8 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#777777] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search make, model, AMG, V8, Coupe..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#F7F6F2] border border-[#E1DED7] rounded-2xl pl-10 pr-9 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#777777] hover:text-[#111111]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Right Controls */}
          <div className="flex items-center space-x-3 justify-between md:justify-end">
            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              className="lg:hidden inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl border border-[#E1DED7] bg-[#F7F6F2] text-xs font-semibold text-[#111111]"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#B39463]" />
              <span>Filters {hasActiveFilters && "(Active)"}</span>
            </button>

            {/* Sorting Select */}
            <div className="flex items-center space-x-2">
              <span className="text-xs text-[#777777] hidden sm:inline">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#F7F6F2] border border-[#E1DED7] text-xs font-semibold text-[#111111] rounded-2xl px-3.5 py-2.5 focus:outline-none focus:border-[#111111]"
              >
                <option value="newest">Newest Arrivals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="year-desc">Newest Model Year</option>
                <option value="mileage-asc">Lowest Mileage</option>
              </select>
            </div>

            {/* Grid / List toggle */}
            <div className="hidden sm:flex items-center bg-[#F7F6F2] rounded-2xl p-1 border border-[#E1DED7]">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-1.5 rounded-xl transition-colors ${
                  viewMode === "grid" ? "bg-white shadow text-[#111111]" : "text-[#777777]"
                }`}
                title="Grid view"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-1.5 rounded-xl transition-colors ${
                  viewMode === "list" ? "bg-white shadow text-[#111111]" : "text-[#777777]"
                }`}
                title="List view"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Database connectivity error state */}
        {loadError && (
          <div className="mb-8 bg-white rounded-3xl border border-[#E1DED7] p-6 shadow-sm">
            <h2 className="text-base font-bold text-[#111111] mb-1.5">
              Inventory could not be loaded
            </h2>
            <p className="text-xs text-[#555555] mb-2">
              The Supabase catalogue query failed. Confirm the migrations in{" "}
              <code className="bg-[#F7F6F2] px-1.5 py-0.5 rounded border border-[#E1DED7]">supabase/migrations</code>{" "}
              have been applied to your project.
            </p>
            <p className="text-[11px] font-mono text-[#777777]">{loadError}</p>
          </div>
        )}

        {/* Layout Grid: Sidebar Filters + Vehicles Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters (Desktop) */}
          <aside
            className={`lg:block ${
              mobileFilterOpen ? "block" : "hidden"
            } bg-white rounded-3xl p-6 border border-[#E1DED7] shadow-sm space-y-6 h-fit sticky top-28`}
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#F0EFEA]">
              <span className="text-sm font-bold text-[#111111] uppercase tracking-wider">
                Filter Inventory
              </span>
              {hasActiveFilters && (
                <button
                  onClick={resetFilters}
                  className="text-xs text-[#B39463] hover:underline flex items-center gap-1 font-medium"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset All</span>
                </button>
              )}
            </div>

            {/* Brand Filter */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#444444] mb-2">
                Brand
              </label>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full bg-[#F7F6F2] border border-[#E1DED7] rounded-xl px-3 py-2 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
              >
                <option value="all">All Brands</option>
                {uniqueBrands.filter((b) => b !== "all").map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            {/* Body Type */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#444444] mb-2">
                Body Type
              </label>
              <select
                value={selectedBody}
                onChange={(e) => setSelectedBody(e.target.value)}
                className="w-full bg-[#F7F6F2] border border-[#E1DED7] rounded-xl px-3 py-2 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
              >
                <option value="all">All Body Types</option>
                {uniqueBodyTypes.filter((b) => b !== "all").map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            {/* Condition */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#444444] mb-2">
                Condition
              </label>
              <div className="flex flex-col space-y-1.5 text-xs text-[#444444]">
                {["all", "Foreign used", "Brand new", "Locally used"].map((cond) => (
                  <label key={cond} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="condition"
                      checked={selectedCondition === cond}
                      onChange={() => setSelectedCondition(cond)}
                      className="accent-[#111111]"
                    />
                    <span>{cond === "all" ? "Any Condition" : cond}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Fuel Type */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#444444] mb-2">
                Fuel Type
              </label>
              <select
                value={selectedFuel}
                onChange={(e) => setSelectedFuel(e.target.value)}
                className="w-full bg-[#F7F6F2] border border-[#E1DED7] rounded-xl px-3 py-2 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
              >
                <option value="all">All Fuel Types</option>
                <option value="Petrol">Petrol</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Diesel">Diesel</option>
                <option value="Electric">Electric</option>
              </select>
            </div>

            {/* Price Cap */}
            <div>
              <div className="flex justify-between items-baseline mb-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#444444]">
                  Max Price
                </label>
                <span className="text-xs font-bold text-[#111111]">
                  ₦{(maxPrice / 1000000).toFixed(0)}M
                </span>
              </div>
              <input
                type="range"
                min={30000000}
                max={350000000}
                step={5000000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#111111] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-[#777777] mt-1">
                <span>₦30M</span>
                <span>₦350M</span>
              </div>
            </div>

            {/* Sourcing Banner Prompt */}
            <div className="pt-4 border-t border-[#F0EFEA] text-center">
              <p className="text-xs text-[#555555] mb-3">
                Looking for a specific trim not listed here?
              </p>
              <button
                type="button"
                onClick={openFinderModal}
                className="w-full bg-[#111111] hover:bg-[#202020] text-white py-2 rounded-xl text-xs font-semibold transition-colors"
              >
                Request a Car
              </button>
            </div>
          </aside>

          {/* Main Vehicle Listings Column */}
          <main className="lg:col-span-3">
            {/* Result count & active chips */}
            <div className="flex items-center justify-between mb-4 text-xs text-[#666666]">
              <p>
                Showing <strong className="text-[#111111]">{filteredCars.length}</strong> luxury vehicles available
              </p>
              {hasActiveFilters && (
                <button
                  onClick={resetFilters}
                  className="text-[#B39463] hover:underline"
                >
                  Clear all filters
                </button>
              )}
            </div>

            {/* Empty state */}
            {filteredCars.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-[#E1DED7] space-y-4">
                <div className="w-16 h-16 bg-[#F0EFEA] rounded-full flex items-center justify-center mx-auto text-[#777777]">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-[#111111]">No Vehicles Match Your Current Filters</h3>
                <p className="text-xs text-[#666666] max-w-md mx-auto">
                  Try adjusting your price ceiling, fuel type, or brand filter to see more results, or submit a bespoke sourcing request.
                </p>
                <div className="flex items-center justify-center gap-3 pt-2">
                  <button
                    onClick={resetFilters}
                    className="px-5 py-2.5 rounded-full bg-[#111111] text-white text-xs font-semibold hover:bg-[#202020] transition-colors"
                  >
                    Reset Filters
                  </button>
                  <button
                    onClick={openFinderModal}
                    className="px-5 py-2.5 rounded-full border border-[#111111] text-[#111111] text-xs font-semibold hover:bg-[#111111] hover:text-white transition-colors"
                  >
                    Request We Find It
                  </button>
                </div>
              </div>
            ) : viewMode === "list" ? (
              <div className="space-y-6">
                {filteredCars.map((car) => (
                  <VehicleCard key={car.id} vehicle={car} viewMode="list" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredCars.map((car) => (
                  <VehicleCard key={car.id} vehicle={car} viewMode="grid" />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
