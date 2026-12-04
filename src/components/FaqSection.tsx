"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FaqItem {
  q: string;
  a: string;
}

const FAQS: FaqItem[] = [
  {
    q: "How do you verify Nigerian Customs duty and documentation?",
    a: "Every single vehicle in our inventory has its Nigerian Customs Single Goods Declaration (SGD), assessment notice, and bank remittance receipt verified directly through official customs clearance channels. We provide original duty documents at handover."
  },
  {
    q: "Can I bring my personal mechanic or independent diagnostic engineer?",
    a: "Absolutely. We encourage private inspections. You and your diagnostic technicians are welcome to bring OBD2 diagnostic scanners, paint depth gauges, and hoist ramps at our Victoria Island workshop before executing payment."
  },
  {
    q: "How does nationwide insured delivery work?",
    a: "We operate dedicated enclosed flatbed car carriers across Nigeria, including Abuja, Port Harcourt, Ibadan, Kano, and Enugu. Every vehicle in transit is comprehensively insured up to full market value until you sign the physical delivery handover form."
  },
  {
    q: "Do you offer financing and installment payment plans?",
    a: "Yes, we partner with premier Nigerian commercial banks and licensed auto finance institutions. Qualified corporate executives and business owners can access financing with 20% to 30% initial deposit and flexible tenors between 12 and 48 months."
  },
  {
    q: "Can I trade in or sell my existing luxury vehicle?",
    a: "Yes. Through our Sell Your Car concierge, we appraise foreign-used and clean Nigerian-used vehicles. You can submit vehicle details online, and our appraisal team will conduct a physical inspection at our showroom or your residence."
  }
];

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="py-16 sm:py-20 bg-[#F7F6F2] border-t border-[#E1DED7]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#B39463] uppercase mb-2">
            <HelpCircle className="w-4 h-4" />
            <span>Transparency & Trust</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-sm text-[#666666]">
            Clear answers to common questions about inspections, documentation, and delivery.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-[#E1DED7] overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between text-base font-bold text-[#111111] hover:text-[#B39463] transition-colors"
                >
                  <span className="pr-4">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#777777] shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-[#111111]" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm text-[#555555] leading-relaxed border-t border-[#F7F6F2]">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
