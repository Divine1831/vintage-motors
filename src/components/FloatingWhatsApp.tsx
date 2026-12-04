"use client";

import React, { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { DEALERSHIP } from "@/lib/constants";

export function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {/* Expanded Advisor Pill */}
      {isOpen && (
        <div className="mb-3 w-80 bg-white rounded-2xl shadow-2xl border border-[#E1DED7] p-4 text-[#111111] animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="flex items-start justify-between pb-3 border-b border-[#F0EFEA]">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-[#111111] text-[#B39463] flex items-center justify-center font-bold text-xs uppercase tracking-wider">
                  VLM
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
              </div>
              <div>
                <h4 className="font-semibold text-sm text-[#111111]">Vintage Luxury Motors</h4>
                <p className="text-[11px] text-green-600 font-medium">Online · Replies in minutes</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-gray-600 p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="py-3 text-xs text-[#555555] leading-relaxed">
            Welcome to Vintage Luxury Motors. Looking for vehicle availability, inspection reports, or financing terms? Connect directly with our Victoria Island sales concierge.
          </div>

          <a
            href={`https://wa.me/${DEALERSHIP.whatsappNumber}?text=${encodeURIComponent(
              "Hello Vintage Luxury Motors! I am browsing your digital showroom and would like to speak with a sales advisor."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 bg-[#25D366] text-white py-2.5 rounded-xl font-medium text-xs hover:bg-[#20ba59] transition-colors shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Open WhatsApp Chat</span>
          </a>
        </div>
      )}

      {/* Floating Button / Prompt Pill */}
      <div className="flex items-center space-x-2">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="hidden sm:flex items-center gap-3 bg-white hover:bg-[#F7F6F2] text-[#111111] px-4 py-2.5 rounded-full shadow-lg border border-[#E1DED7] transition-all duration-200 group"
        >
          <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></div>
          <div className="text-left">
            <p className="text-[11px] uppercase tracking-wider font-semibold text-[#111111]">
              Talk to a sales advisor
            </p>
            <p className="text-[10px] text-[#777777]">Replies on WhatsApp within minutes</p>
          </div>
        </button>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-13 h-13 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center shadow-xl transition-transform hover:scale-105"
          aria-label="WhatsApp Contact"
        >
          <MessageCircle className="w-7 h-7 fill-white/20" />
        </button>
      </div>
    </div>
  );
}
