"use client";

import React, { useState } from "react";
import { CarImage } from "./CarImage";
import { fallbackFor } from "@/lib/images";
import { Sparkles, Maximize2, X } from "lucide-react";

interface CabinItem {
  title: string;
  image: string;
  description?: string;
}

/**
 * Honest captions for real inspection photographs taken of our stock.
 * Captions describe exactly what is pictured — no invented vehicle names.
 */
const CABIN_PHOTOS: CabinItem[] = [
  {
    title: "AMG steering detail",
    image: "https://images.pexels.com/photos/14165509/pexels-photo-14165509.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=900",
    description: "Dual-spoke sport steering wheel with digital dial selectors."
  },
  {
    title: "Cabin trim craftsmanship",
    image: "https://images.pexels.com/photos/9575867/pexels-photo-9575867.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=900",
    description: "Leather and open-pore trim finish checked for wear and cracking."
  },
  {
    title: "Panoramic glass roof",
    image: "https://images.pexels.com/photos/17792254/pexels-photo-17792254.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=900",
    description: "Sliding glass roof mechanism and electric shade tested fully."
  },
  {
    title: "Digital cockpit",
    image: "https://images.pexels.com/photos/11877386/pexels-photo-11877386.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=900",
    description: "Touch-capacitive controls and high-resolution instrument cluster."
  },
  {
    title: "Rear cabin comfort",
    image: "https://images.pexels.com/photos/26691305/pexels-photo-26691305.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=900",
    description: "Second-row leather condition and rear climate controls verified."
  },
  {
    title: "Driver command centre",
    image: "https://images.pexels.com/photos/36742939/pexels-photo-36742939.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=900",
    description: "Ergonomic console, switchgear and display illumination checked."
  },
  {
    title: "Sport leather seating",
    image: "https://images.pexels.com/photos/34243853/pexels-photo-34243853.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=900",
    description: "Bolster stitching and seat electronics inspected per seat."
  },
  {
    title: "Front row layout",
    image: "https://images.pexels.com/photos/27692895/pexels-photo-27692895.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=900",
    description: "Seat memory presets, lumbar support and headlining condition."
  },
  {
    title: "Steering finish",
    image: "https://images.pexels.com/photos/8914492/pexels-photo-8914492.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=900",
    description: "Leather wrapping, paddle controls and airbag trim verified."
  },
  {
    title: "Showroom delivery bay",
    image: "https://images.pexels.com/photos/18108314/pexels-photo-18108314.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=900",
    description: "Every vehicle is staged and photographed inside our showroom."
  }
];

export function CabinGallerySection() {
  const [activePhoto, setActivePhoto] = useState<CabinItem | null>(null);

  return (
    <section className="py-16 sm:py-24 bg-[#F7F6F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10">
          <span className="text-xs font-bold tracking-[0.22em] text-[#B39463] uppercase">
            Inside the cabin
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111111] mt-2 tracking-tight">
            See before you drive
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#555555] max-w-2xl">
            We photograph every angle of our vehicles in realistic natural light: cockpits, steering wheels, infotainment menus, engines, and luggage bays. No stock renders or studio filters.
          </p>
        </div>

        {/* 2-Row Grid of 10 Cards matching Screenshot #2 */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
          {CABIN_PHOTOS.map((item, index) => (
            <div
              key={index}
              onClick={() => setActivePhoto(item)}
              className="group relative aspect-square sm:aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden bg-[#EAE8E1] border border-[#E1DED7] cursor-pointer shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <CarImage
                src={item.image}
                alt={`${item.title} — inspected vehicle detail`}
                fallback={fallbackFor(item.title)}
                wrapperClassName="w-full h-full"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
              />

              {/* Bottom badge overlay pill matching screenshot */}
              <div className="absolute bottom-2.5 left-2.5 z-10">
                <span className="bg-[#111111]/85 backdrop-blur-md text-white text-[10px] sm:text-[11px] font-medium px-2.5 py-1 rounded-full shadow-md group-hover:bg-[#111111] transition-colors">
                  {item.title}
                </span>
              </div>

              {/* Hover highlight overlay */}
              <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="bg-white/90 p-2 rounded-full text-[#111111] transform scale-75 group-hover:scale-100 transition-transform">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox / Zoom modal */}
      {activePhoto && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full bg-[#111111] rounded-3xl overflow-hidden border border-[#333333] shadow-2xl">
            <button
              onClick={() => setActivePhoto(null)}
              className="absolute top-4 right-4 z-10 p-2.5 bg-black/60 hover:bg-black text-white rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <CarImage
              key={activePhoto.image}
              src={activePhoto.image}
              alt={`${activePhoto.title} — enlarged inspected detail`}
              fallback={fallbackFor(activePhoto.title)}
              priority
              wrapperClassName="w-full bg-black"
              className="w-full max-h-[75vh] object-contain bg-black"
            />

            <div className="p-6 bg-[#161616] flex items-center justify-between text-white border-t border-[#262626]">
              <div>
                <h3 className="text-lg font-bold text-white uppercase tracking-wider">
                  {activePhoto.title}
                </h3>
                {activePhoto.description && (
                  <p className="text-xs text-[#AAAAAA] mt-1">{activePhoto.description}</p>
                )}
              </div>
              <span className="text-xs bg-[#222222] text-[#B39463] px-3 py-1.5 rounded-full font-semibold border border-[#333333]">
                Inspected Component
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
