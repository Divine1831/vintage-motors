"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { formatNaira, formatMileage, getWhatsAppVehicleEnquiryUrl, DEALERSHIP } from "@/lib/constants";
import { useShowroom } from "@/context/ShowroomContext";
import type { CarSummary } from "@/lib/types";
import { VehicleCard } from "@/components/VehicleCard";
import { CarImage } from "@/components/CarImage";
import { normaliseGallery, fallbackFor } from "@/lib/images";
import { FinancingCalculator } from "@/components/FinancingCalculator";
import {
  ChevronRight,
  Heart,
  Scale,
  Share2,
  CheckCircle2,
  ShieldCheck,
  FileCheck2,
  Clock,
  Sparkles,
  Maximize2,
  X,
  MessageCircle,
  PhoneCall
} from "lucide-react";

interface VehicleDetailClientProps {
  vehicle: CarSummary;
  fullDetails: {
    description: string;
    features: string[];
    cabinImages: { label: string; url: string }[];
    vin: string;
    seats: number;
    driveType: string;
  };
  similarVehicles: CarSummary[];
}

export function VehicleDetailClient({
  vehicle,
  fullDetails,
  similarVehicles
}: VehicleDetailClientProps) {
  const {
    isInWishlist,
    toggleWishlist,
    isInCompare,
    toggleCompare,
    openViewingModal,
    addRecentlyViewed
  } = useShowroom();

  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  useEffect(() => {
    addRecentlyViewed(vehicle);
  }, [vehicle.id]);

  // Guarantees a non-empty, fully valid gallery so no broken thumbnail can render.
  const images = useMemo(() => normaliseGallery(vehicle.images), [vehicle.images]);

  const isFavorited = isInWishlist(vehicle.id);
  const isCompared = isInCompare(vehicle.id);

  const handleShare = async () => {
    if (typeof window !== "undefined") {
      const shareUrl = window.location.href;
      if (navigator.share) {
        try {
          await navigator.share({
            title: `${vehicle.year} ${vehicle.title} — Vintage Luxury Motors`,
            text: `Check out this ${vehicle.year} ${vehicle.title} (${formatNaira(vehicle.price)}) at Vintage Luxury Motors.`,
            url: shareUrl
          });
          return;
        } catch {
          // fallback to clipboard
        }
      }
      navigator.clipboard.writeText(shareUrl);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    }
  };

  return (
    <div className="bg-[#F7F6F2] min-h-screen py-6 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation matching Screenshot #3 */}
        <nav className="flex items-center space-x-2 text-xs text-[#777777] mb-6">
          <Link href="/" className="hover:text-[#111111] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#B39463]" />
          <Link href="/showroom" className="hover:text-[#111111] transition-colors">
            Showroom
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#B39463]" />
          <span className="text-[#111111] font-semibold truncate max-w-[200px] sm:max-w-none">
            {vehicle.title}
          </span>
        </nav>

        {/* 2-Column Main Showcase Grid matching Screenshot #3 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Photos Gallery matching Screenshot #3 */}
          <div className="lg:col-span-7 space-y-4">
            {/* Main Stage Image */}
            <div className="relative aspect-[16/11] sm:aspect-[16/10] rounded-3xl overflow-hidden bg-[#EAE8E1] border border-[#E1DED7] shadow-lg group">
              <CarImage
                key={images[activePhotoIndex]}
                src={images[activePhotoIndex]}
                alt={`${vehicle.year} ${vehicle.title} — photograph ${activePhotoIndex + 1} of ${images.length}`}
                fallback="car"
                priority
                wrapperClassName="w-full h-full cursor-pointer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                onClick={() => setLightboxOpen(true)}
              />

              {/* Photo Count badge (e.g. "1 / 4 photos") matching screenshot #3 */}
              <div className="absolute bottom-4 right-4 z-10">
                <span className="bg-black/75 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow">
                  {activePhotoIndex + 1} / {images.length} photos
                </span>
              </div>

              {/* Expand Lightbox Button */}
              <button
                onClick={() => setLightboxOpen(true)}
                className="absolute top-4 right-4 p-2.5 bg-black/60 hover:bg-black/80 text-white rounded-full backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity"
                title="Expand full screen"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>

            {/* Thumbnail Navigation Row matching Screenshot #3 */}
            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActivePhotoIndex(idx)}
                    className={`relative w-28 sm:w-36 aspect-[16/10] rounded-2xl overflow-hidden shrink-0 border-2 transition-all duration-200 ${
                      activePhotoIndex === idx
                        ? "border-[#111111] shadow-md scale-102"
                        : "border-[#E1DED7] opacity-70 hover:opacity-100"
                    }`}
                  >
                    <CarImage
                      src={img}
                      alt={`${vehicle.title} thumbnail ${idx + 1}`}
                      fallback="car"
                      priority={idx === activePhotoIndex}
                      wrapperClassName="w-full h-full"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Specifications & Actions matching Screenshot #3 */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              {/* Brand Eyebrow in Gold */}
              <span className="text-xs sm:text-sm font-bold tracking-[0.22em] text-[#B39463] uppercase block">
                {vehicle.brand.toUpperCase()}
              </span>

              {/* Vehicle Title */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111111] tracking-tight mt-1 leading-[1.1]">
                {vehicle.model}
              </h1>

              {/* Status Badges Row matching Screenshot #3 */}
              <div className="mt-3 flex flex-wrap gap-2 text-xs font-medium">
                <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 rounded-full font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  {vehicle.availability}
                </span>
                <span className="bg-white text-[#202020] border border-[#E1DED7] px-3 py-1 rounded-full">
                  {vehicle.condition}
                </span>
                <span className="bg-white text-[#202020] border border-[#E1DED7] px-3 py-1 rounded-full">
                  {vehicle.year}
                </span>
                <span className="bg-white text-[#202020] border border-[#E1DED7] px-3 py-1 rounded-full">
                  {vehicle.exteriorColor}
                </span>
              </div>

              {/* Price Row matching Screenshot #3 */}
              <div className="mt-6 flex items-baseline gap-3">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#111111] tracking-tight">
                  {formatNaira(vehicle.price)}
                </span>
                <span className="text-xs sm:text-sm text-[#777777]">
                  Negotiable · duty cleared
                </span>
              </div>
            </div>

            {/* Specifications Grid Box (2 columns x 3 rows) matching Screenshot #3 */}
            <div className="bg-white rounded-3xl border border-[#E1DED7] overflow-hidden shadow-sm">
              <div className="grid grid-cols-2 divide-x divide-y divide-[#E1DED7]">
                <div className="p-4 sm:p-5">
                  <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#777777]">
                    Mileage
                  </p>
                  <p className="text-sm sm:text-base font-bold text-[#111111] mt-0.5">
                    {formatMileage(vehicle.mileage)}
                  </p>
                </div>
                <div className="p-4 sm:p-5">
                  <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#777777]">
                    Transmission
                  </p>
                  <p className="text-sm sm:text-base font-bold text-[#111111] mt-0.5">
                    {vehicle.transmission}
                  </p>
                </div>
                <div className="p-4 sm:p-5">
                  <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#777777]">
                    Engine
                  </p>
                  <p className="text-sm sm:text-base font-bold text-[#111111] mt-0.5">
                    {vehicle.engine}
                  </p>
                </div>
                <div className="p-4 sm:p-5">
                  <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#777777]">
                    Fuel
                  </p>
                  <p className="text-sm sm:text-base font-bold text-[#111111] mt-0.5">
                    {vehicle.fuelType}
                  </p>
                </div>
                <div className="p-4 sm:p-5">
                  <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#777777]">
                    Body
                  </p>
                  <p className="text-sm sm:text-base font-bold text-[#111111] mt-0.5">
                    {vehicle.bodyType}
                  </p>
                </div>
                <div className="p-4 sm:p-5">
                  <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#777777]">
                    Colour
                  </p>
                  <p className="text-sm sm:text-base font-bold text-[#111111] mt-0.5 truncate">
                    {vehicle.exteriorColor}
                  </p>
                </div>
              </div>
            </div>

            {/* Primary Action Buttons matching Screenshot #3 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => openViewingModal(vehicle)}
                className="w-full bg-[#111111] hover:bg-[#202020] text-white py-3.5 rounded-full text-sm font-semibold tracking-wide transition-all shadow-md hover:shadow-xl"
              >
                Reserve this car
              </button>

              <button
                type="button"
                onClick={() => openViewingModal(vehicle)}
                className="w-full bg-transparent hover:bg-white text-[#111111] border border-[#111111] py-3.5 rounded-full text-sm font-semibold tracking-wide transition-all"
              >
                Book a viewing
              </button>
            </div>

            {/* Installment Banner matching Screenshot #3 */}
            <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E1DED7] flex items-center justify-between shadow-sm">
              <span className="text-xs sm:text-sm text-[#555555]">
                Pay in instalments from
              </span>
              <div className="text-right">
                <span className="text-base sm:text-lg font-bold text-[#111111]">
                  {formatNaira(vehicle.monthlyPayment || Math.round(vehicle.price / 24))}
                </span>
                <span className="text-xs text-[#777777]"> / month</span>
              </div>
            </div>

            {/* Talk to sales advisor on WhatsApp matching Screenshot #3 */}
            <a
              href={getWhatsAppVehicleEnquiryUrl(vehicle.title, vehicle.price)}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white hover:bg-[#F0EFEA] rounded-2xl p-4 border border-[#E1DED7] flex items-center space-x-3 transition-colors group shadow-sm"
            >
              <div className="w-10 h-10 rounded-full bg-[#111111] text-[#B39463] flex items-center justify-center font-bold text-xs shrink-0">
                VLM
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs sm:text-sm font-bold text-[#111111] group-hover:text-[#B39463] transition-colors">
                  Talk to a sales advisor
                </p>
                <p className="text-[11px] text-[#777777]">
                  Replies on WhatsApp within minutes
                </p>
              </div>
              <MessageCircle className="w-5 h-5 text-[#25D366] shrink-0" />
            </a>

            {/* Wishlist, Compare, and Share quick tools */}
            <div className="flex items-center justify-between pt-2 px-2 text-xs text-[#666666]">
              <button
                onClick={() => toggleWishlist(vehicle)}
                className="flex items-center gap-1.5 hover:text-[#111111] transition-colors"
              >
                <Heart
                  className={`w-4 h-4 ${
                    isFavorited ? "fill-red-500 text-red-500" : ""
                  }`}
                />
                <span>{isFavorited ? "Saved to Wishlist" : "Save to Wishlist"}</span>
              </button>

              <button
                onClick={() => toggleCompare(vehicle)}
                className="flex items-center gap-1.5 hover:text-[#111111] transition-colors"
              >
                <Scale
                  className={`w-4 h-4 ${isCompared ? "text-[#B39463]" : ""}`}
                />
                <span>{isCompared ? "In Comparison" : "Compare"}</span>
              </button>

              <button
                onClick={handleShare}
                className="flex items-center gap-1.5 hover:text-[#111111] transition-colors"
              >
                <Share2 className="w-4 h-4" />
                <span>{copiedShare ? "Link Copied!" : "Share"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Detailed Sections Tabs below Main Hero */}
        <div className="mt-16 sm:mt-24 space-y-16">
          {/* Detailed Overview & Description */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E1DED7] shadow-sm">
            <h2 className="text-2xl font-bold text-[#111111] mb-4">
              Vehicle Overview & Provenance
            </h2>
            <div className="text-sm text-[#555555] leading-relaxed space-y-3 max-w-4xl">
              <p>{fullDetails.description}</p>
              <p>
                VIN: <code className="bg-[#F7F6F2] px-2 py-0.5 rounded text-[#111111] font-mono text-xs">{fullDetails.vin || "CONFIDENTIAL / VERIFIED ON VIEWING"}</code> · Drive Configuration: <strong>{fullDetails.driveType}</strong> · Seating Capacity: <strong>{fullDetails.seats} Passengers</strong>.
              </p>
            </div>

            {/* Verified Inspection Standards Checklist */}
            <div className="mt-8 pt-8 border-t border-[#F0EFEA]">
              <h3 className="text-xs font-bold tracking-[0.2em] text-[#B39463] uppercase mb-4">
                Inspection & Verification Checkpoints
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#444444]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>100% Customs SGD Duty Documented</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Engine Compression & Fluid Analysis</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Transmission & Gearbox Smooth Shift</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Frame & Structural Accident Verification</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Suspension & Bushings Inspected</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>OBD2 Computer Diagnostic Scan Clear</span>
                </div>
              </div>
            </div>
          </div>

          {/* Key Features Grid */}
          {fullDetails.features.length > 0 && (
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E1DED7] shadow-sm">
              <h2 className="text-2xl font-bold text-[#111111] mb-6">
                Equipment & Options
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {fullDetails.features.map((feat, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-[#F7F6F2] border border-[#E1DED7] flex items-center space-x-2.5 text-xs text-[#202020] font-medium"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#B39463] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Cabin Close-Ups for this vehicle if available */}
          {fullDetails.cabinImages.length > 0 && (
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E1DED7] shadow-sm">
              <h2 className="text-2xl font-bold text-[#111111] mb-2">
                Inside The Cabin
              </h2>
              <p className="text-xs text-[#666666] mb-6">
                Inspected components, steering ergonomics, displays, and seating surfaces.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {fullDetails.cabinImages.map((c, idx) => (
                  <div
                    key={idx}
                    className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#EAE8E1] border border-[#E1DED7]"
                  >
                    <CarImage
                      src={c.url}
                      alt={`${vehicle.title} — ${c.label}`}
                      fallback={fallbackFor(c.label)}
                      wrapperClassName="w-full h-full"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-106"
                    />
                    <div className="absolute bottom-2.5 left-2.5">
                      <span className="bg-black/75 backdrop-blur-md text-white text-[10px] font-medium px-2.5 py-1 rounded-full">
                        {c.label}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Financing Calculator Prefilled */}
          <div>
            <FinancingCalculator initialPrice={vehicle.price} vehicleTitle={vehicle.title} />
          </div>

          {/* Similar Showroom Vehicles */}
          {similarVehicles.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <span className="text-xs font-bold tracking-[0.2em] text-[#B39463] uppercase">
                    Related Inventory
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] mt-1">
                    Similar Luxury Vehicles
                  </h2>
                </div>
                <Link
                  href="/showroom"
                  className="text-xs font-semibold text-[#111111] hover:text-[#B39463]"
                >
                  View full showroom →
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {similarVehicles.map((car) => (
                  <VehicleCard key={car.id} vehicle={car} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Full-Screen Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors z-10"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="relative max-w-6xl w-full max-h-[85vh] flex flex-col items-center justify-center">
            <CarImage
              key={images[activePhotoIndex]}
              src={images[activePhotoIndex]}
              alt={`${vehicle.year} ${vehicle.title} — enlarged view`}
              fallback="car"
              priority
              wrapperClassName="w-full max-h-[80vh] rounded-2xl"
              className="max-h-[80vh] w-full object-contain rounded-2xl"
            />
            <div className="mt-4 flex items-center gap-3">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActivePhotoIndex(i)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    activePhotoIndex === i ? "bg-[#B39463] scale-125" : "bg-white/40"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
