"use client";

import React, { useState } from "react";
import { Maximize2, X } from "lucide-react";
import { VehicleImage } from "@/components/VehicleImage";
import { CABIN } from "@/lib/vehicle-images";

interface CabinItem {
  title: string;
  image: string;
  description?: string;
}

const CABIN_PHOTOS: CabinItem[] = [
  { title: "AMG steering wheel", image: CABIN.mercedesWheel, description: "Flat-bottom AMG wheel with drive-mode controls." },
  { title: "Sport cockpit", image: CABIN.maseratiStyleWheel, description: "Driver-focused cockpit with leather-wrapped wheel." },
  { title: "Panoramic cabin", image: CABIN.mercedesEqbInterior, description: "Widescreen digital displays and open, airy cabin." },
  { title: "Mercedes cockpit", image: CABIN.mercedesSteering, description: "Touch controls and high-resolution instrument cluster." },
  { title: "S-Class interior", image: CABIN.mercedesSClassInterior, description: "Executive-class leather and ambient lighting." },
  { title: "Digital dashboard", image: CABIN.modernDash, description: "Clean centre console and infotainment layout." },
  { title: "Red leather seats", image: CABIN.redLeather, description: "Contrast-stitched sport seating." },
  { title: "Grand tourer cabin", image: CABIN.classicCockpit, description: "Wood and leather craftsmanship." },
  { title: "Steering detail", image: CABIN.steeringDetail, description: "Close-up of materials and switchgear." },
  { title: "Rear cabin", image: CABIN.mercedesSClassInterior, description: "Rear seating and passenger comfort." }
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
            A look at the cabins, cockpits and materials you can expect across our inventory. Ask us for the full photo set of any listing, including interior, engine and boot, before you book a viewing.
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
              <span className="absolute inset-0">
                <VehicleImage src={item.image} alt={`${item.title} — luxury car interior`} width={600} ratio={4 / 3} sizes="(max-width: 640px) 50vw, 20vw" />
              </span>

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

            <div className="w-full h-[60vh] sm:h-[72vh] bg-black">
              <VehicleImage src={activePhoto.image} alt={activePhoto.title} width={1800} fit="contain" sizes="100vw" priority />
            </div>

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
                Interior detail
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
