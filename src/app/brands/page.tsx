import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export const metadata = {
  title: "Luxury Automotive Brands | Vintage Luxury Motors",
  description:
    "Explore the world's most prestigious automotive marques available at Vintage Luxury Motors, Victoria Island, Lagos."
};

const ALL_BRANDS = [
  {
    name: "Mercedes-Benz",
    origin: "Germany",
    description: "The pinnacle of German executive luxury, from the AMG G 63 to the GT 4-Door and GLC coupes.",
    popular: ["G 63 AMG", "GLC 43 Coupe", "CLE 53", "S-Class", "GLE 450"]
  },
  {
    name: "Lexus",
    origin: "Japan",
    description: "Legendary Japanese dependability fused with supreme luxury comfort and dynamic F-Sport performance.",
    popular: ["RX 350 F Sport", "IS 350", "ES 350", "LX 600", "GX 550"]
  },
  {
    name: "Range Rover",
    origin: "United Kingdom",
    description: "Peerless British all-terrain luxury, executive seating, and peerless presence.",
    popular: ["Autobiography LWB", "Sport Dynamic", "Velar", "Defender 110"]
  },
  {
    name: "Toyota",
    origin: "Japan",
    description: "Unrivaled rugged endurance, bulletproof reliability, and legendary VIP commanding capability.",
    popular: ["Land Cruiser 300 VXR", "Prado TX-L", "Hilux Adventure", "Venza"]
  },
  {
    name: "Porsche",
    origin: "Germany",
    description: "Precision motorsport heritage distilled into daily drivable sports cars and high-performance SUVs.",
    popular: ["911 Carrera S", "Panamera GTS", "Cayenne Coupe", "Macan GTS"]
  },
  {
    name: "BMW",
    origin: "Germany",
    description: "The ultimate driving machine. High-revving M-Power sedans and commanding X-drive luxury SAVs.",
    popular: ["M5 Competition", "X7 M60i", "M4 Coupe", "7 Series"]
  },
  {
    name: "Audi",
    origin: "Germany",
    description: "Progressive quattro performance, avant-garde interior technology, and RS sporting pedigree.",
    popular: ["RS Q8", "RS6 Avant", "A8 L", "Q7 Quattro"]
  },
  {
    name: "Rolls-Royce",
    origin: "United Kingdom",
    description: "The ultimate standard of automotive sovereignty. Available through bespoke concierge sourcing.",
    popular: ["Cullinan Black Badge", "Ghost Extended", "Phantom VIII"]
  },
  {
    name: "Bentley",
    origin: "United Kingdom",
    description: "Effortless grand touring power handcrafted with exquisite Crewe leather and dual-turbocharged W12/V8s.",
    popular: ["Bentayga Azure", "Continental GT Speed", "Flying Spur"]
  }
];

export default function BrandsPage() {
  return (
    <div className="bg-[#F7F6F2] min-h-screen py-8 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#B39463] uppercase mb-2">
            <Sparkles className="w-4 h-4" />
            <span>Curated Manufacturers</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#111111] tracking-tight">
            World-Class Automotive Brands
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#666666] leading-relaxed">
            At Vintage Luxury Motors, we specialize exclusively in the world's most distinguished automotive brands, backed by authentic provenance and certified inspection.
          </p>
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ALL_BRANDS.map((brand) => (
            <div
              key={brand.name}
              className="bg-white rounded-3xl p-8 border border-[#E1DED7] shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-bold tracking-widest uppercase text-[#B39463]">
                    {brand.origin}
                  </span>
                  <span className="text-xs bg-[#F7F6F2] text-[#444444] px-2.5 py-1 rounded-full font-medium">
                    Verified
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-[#111111] mb-2">
                  {brand.name}
                </h3>
                <p className="text-xs text-[#666666] leading-relaxed mb-6">
                  {brand.description}
                </p>

                <div className="mb-6">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#777777] mb-2">
                    Popular Showroom Trims:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {brand.popular.map((model) => (
                      <span
                        key={model}
                        className="text-[11px] bg-[#F7F6F2] text-[#202020] px-2.5 py-1 rounded-lg border border-[#EAE8E1]"
                      >
                        {model}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#F0EFEA]">
                <Link
                  href={`/showroom?brand=${encodeURIComponent(brand.name)}`}
                  className="w-full inline-flex items-center justify-between text-xs font-semibold text-[#111111] hover:text-[#B39463] group transition-colors"
                >
                  <span>Explore {brand.name} Inventory</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
