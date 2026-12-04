import React from "react";
import Link from "next/link";
import { DEALERSHIP } from "@/lib/constants";
import { ShieldCheck, MapPin, Phone, MessageCircle, Clock, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0D0D0D] text-[#CCCCCC] pt-16 pb-12 border-t border-[#1F1F1F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-[#222222]">
          {/* Brand info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-baseline space-x-2">
              <span className="text-xl font-bold tracking-tight text-white uppercase font-sans">
                Vintage Luxury
              </span>
              <span className="text-xs tracking-[0.25em] text-[#B39463] uppercase font-semibold">
                Motors
              </span>
            </div>
            <p className="text-sm text-[#999999] max-w-sm leading-relaxed">
              Luxury and foreign-used cars, meticulously inspected and delivered across Nigeria. Clear prices, authentic customs documentation, and bespoke concierge procurement.
            </p>
            <div className="pt-2 flex items-center space-x-3 text-xs text-[#E1DED7]">
              <span className="inline-flex items-center gap-1.5 bg-[#1F1F1F] px-3 py-1.5 rounded-full border border-[#333333]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#B39463]" />
                <span>160-Point Certified Inspection</span>
              </span>
              <span className="inline-flex items-center gap-1.5 bg-[#1F1F1F] px-3 py-1.5 rounded-full border border-[#333333]">
                <span>100% Customs Duty Cleared</span>
              </span>
            </div>
          </div>

          {/* Showroom links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B39463] mb-4">
              Showroom
            </h3>
            <ul className="space-y-2.5 text-sm text-[#999999]">
              <li>
                <Link href="/showroom?brand=Mercedes-Benz" className="hover:text-white transition-colors">
                  Mercedes-Benz
                </Link>
              </li>
              <li>
                <Link href="/showroom?brand=Lexus" className="hover:text-white transition-colors">
                  Lexus
                </Link>
              </li>
              <li>
                <Link href="/showroom?brand=Toyota" className="hover:text-white transition-colors">
                  Toyota
                </Link>
              </li>
              <li>
                <Link href="/showroom?brand=Range Rover" className="hover:text-white transition-colors">
                  Range Rover
                </Link>
              </li>
              <li>
                <Link href="/showroom?brand=Porsche" className="hover:text-white transition-colors">
                  Porsche
                </Link>
              </li>
              <li>
                <Link href="/showroom?brand=BMW" className="hover:text-white transition-colors">
                  BMW
                </Link>
              </li>
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B39463] mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-[#999999]">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About us
                </Link>
              </li>
              <li>
                <Link href="/financing" className="hover:text-white transition-colors">
                  Financing calculator
                </Link>
              </li>
              <li>
                <Link href="/sell-your-car" className="hover:text-white transition-colors">
                  Sell your car
                </Link>
              </li>
              <li>
                <Link href="/compare" className="hover:text-white transition-colors">
                  Vehicle comparison
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact showroom
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#B39463] transition-colors text-xs text-[#777777]">
                  Dealership Admin
                </Link>
              </li>
            </ul>
          </div>

          {/* Visit & Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B39463] mb-4">
              Visit Showroom
            </h3>
            <div className="space-y-3 text-sm text-[#999999]">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#B39463] shrink-0 mt-0.5" />
                <p className="text-xs leading-relaxed">{DEALERSHIP.address}</p>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-[#B39463] shrink-0" />
                <p className="text-xs">{DEALERSHIP.openingHours}</p>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#B39463] shrink-0" />
                <a href={`tel:${DEALERSHIP.phone}`} className="text-xs hover:text-white">
                  {DEALERSHIP.phoneFormatted}
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                <a
                  href={`https://wa.me/${DEALERSHIP.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#25D366] hover:underline"
                >
                  WhatsApp us anytime
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-[#666666] gap-4">
          <p>© {new Date().getFullYear()} {DEALERSHIP.name}. All rights reserved.</p>
          <div className="flex items-center space-x-6 text-[#777777]">
            <span>Privacy Policy</span>
            <span>Terms of Dealership</span>
            <span>Inspection Protocol</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
