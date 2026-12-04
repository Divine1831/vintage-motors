import React from "react";
import Link from "next/link";
import { DEALERSHIP } from "@/lib/constants";
import {
  ShieldCheck,
  FileCheck2,
  Truck,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Clock,
  Phone
} from "lucide-react";
import { VehicleImage } from "@/components/VehicleImage";
import { VEHICLE_GALLERIES } from "@/lib/vehicle-images";

export const metadata = {
  title: "About Us | Vintage Luxury Motors — Good Cars. Honest Dealing.",
  description:
    "Learn about Vintage Luxury Motors. We bring in clean, inspected luxury and foreign-used cars to Victoria Island, Lagos — clear prices, clear papers, no surprises."
};

export default function AboutPage() {
  return (
    <div className="bg-[#F7F6F2] min-h-screen py-8 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Top Headline Row matching Screenshot #1 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 sm:mb-16">
          <div className="lg:col-span-7">
            <span className="text-xs sm:text-sm font-bold tracking-[0.2em] text-[#B39463] uppercase block mb-3">
              About Vintage Luxury Motors
            </span>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-[#111111] tracking-tight leading-[1.05]">
              Good cars. <br />
              Honest dealing.
            </h1>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-end">
            <p className="text-base sm:text-lg text-[#555555] leading-relaxed max-w-xl">
              We bring in clean, inspected luxury and foreign-used cars and sell them the way we'd want to buy one — clear prices, clear papers, no surprises on handover day.
            </p>
          </div>
        </div>

        {/* Feature Hero Vehicle Image matching Screenshot #1 */}
        <div className="relative rounded-3xl lg:rounded-[36px] overflow-hidden border border-[#E1DED7] shadow-xl aspect-[16/9] sm:aspect-[21/10] bg-[#111111] mb-16">
          <VehicleImage
            src={VEHICLE_GALLERIES["lexus-rx-350-f-sport-2021"][0]}
            fallbacks={VEHICLE_GALLERIES["range-rover-autobiography-lwb-2022"].slice(0, 1)}
            brand="Lexus"
            bodyType="SUV"
            alt="Lexus RX 350 F Sport at Vintage Luxury Motors"
            width={1800}
            ratio={2.1}
            sizes="100vw"
            priority
          />
          <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-[#E1DED7] shadow-xl max-w-sm hidden sm:block">
            <span className="text-[11px] font-bold text-[#B39463] uppercase tracking-wider block mb-0.5">
              Victoria Island Showroom
            </span>
            <p className="text-xs text-[#555555]">
              Every listed vehicle is physically available for test drives and comprehensive diagnostic inspection.
            </p>
          </div>
        </div>

        {/* Our Story & Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold tracking-[0.2em] text-[#B39463] uppercase">
              Our Founding Principles
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
              A Transparent Way to Acquire Luxury in Nigeria
            </h2>
            <div className="space-y-4 text-sm text-[#555555] leading-relaxed">
              <p>
                Vintage Luxury Motors was established to eradicate the uncertainties traditionally associated with buying imported cars in Nigeria. From ambiguous customs clearance to hidden electrical defects and rolled-back odometers, car shoppers have long faced unwarranted risks.
              </p>
              <p>
                We operate on a radically straightforward principle: <strong>complete transparency before you pay a single Naira</strong>. We share the actual customs single goods declaration, run independent diagnostic computer scans, verify title history, and invite your mechanical experts to evaluate every component.
              </p>
              <p>
                Whether you seek a handcrafted Mercedes-AMG G 63, an executive Range Rover Autobiography, or a bulletproof Toyota Land Cruiser, our team sources only pristine examples with verified pedigree.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white rounded-3xl p-8 sm:p-10 border border-[#E1DED7] shadow-sm space-y-6">
            <h3 className="text-xl font-bold text-[#111111]">
              The Vintage Luxury Motors Standard
            </h3>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-[#F0EFEA] text-[#111111] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-[#B39463]" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#111111]">160-Point Physical & OBD2 Check</h4>
                  <p className="text-xs text-[#666666] mt-0.5">
                    Engine compression, transmission fluid, suspension arms, brake pads, and electronics are thoroughly tested.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-[#F0EFEA] text-[#111111] flex items-center justify-center shrink-0">
                  <FileCheck2 className="w-5 h-5 text-[#B39463]" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#111111]">100% Genuine Customs Duty Documents</h4>
                  <p className="text-xs text-[#666666] mt-0.5">
                    Original customs assessment notices, SGD documentation, and port exit gates are verified with Nigerian Customs.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-[#F0EFEA] text-[#111111] flex items-center justify-center shrink-0">
                  <Truck className="w-5 h-5 text-[#B39463]" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#111111]">Nationwide Insured Delivery</h4>
                  <p className="text-xs text-[#666666] mt-0.5">
                    Enclosed transport to Abuja, Port Harcourt, Ibadan, or any location in Nigeria with transit insurance.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#F0EFEA]">
              <Link
                href="/showroom"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#111111] hover:bg-[#202020] text-white py-3.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-colors"
              >
                <span>Browse Available Fleet</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Flagship Showroom Visit Box */}
        <div className="bg-[#111111] text-white rounded-3xl p-8 sm:p-14 border border-[#222222] shadow-2xl">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-[0.2em] text-[#B39463] uppercase">
              Victoria Island Flagship
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1 mb-4">
              Experience the Showroom in Person
            </h2>
            <p className="text-sm text-[#AAAAAA] leading-relaxed mb-8">
              We welcome private visits, test drives, and technical evaluations. Our concierge showroom offers private meeting suites, comfortable coffee lounges, and direct access to our vehicle inventory.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#CCCCCC] mb-8">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#B39463]" />
                <span>{DEALERSHIP.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#B39463]" />
                <span>{DEALERSHIP.openingHours}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B39463]" />
                <span>{DEALERSHIP.phoneFormatted}</span>
              </div>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#B39463] hover:bg-[#A08252] text-white px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              <span>Get Showroom Directions</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
