import React from "react";
import { ShieldCheck, FileCheck2, Truck } from "lucide-react";

export function TrustHighlightsSection() {
  const highlights = [
    {
      icon: ShieldCheck,
      title: "Inspected, every time",
      description: "A multi-point check on engine, body and electronics, shared with you before you pay."
    },
    {
      icon: FileCheck2,
      title: "Clean documents",
      description: "Customs duty, registration papers and ownership history sorted and handed over."
    },
    {
      icon: Truck,
      title: "Delivered anywhere",
      description: "Insured delivery to your door, or collect it from our showroom with a full handover."
    }
  ];

  return (
    <section className="py-12 bg-[#F7F6F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl p-8 border border-[#E1DED7] shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#F0EFEA] flex items-center justify-center text-[#111111] mb-6">
                  <Icon className="w-6 h-6 stroke-[1.6]" />
                </div>
                <h3 className="text-xl font-bold text-[#111111] tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-[#666666] leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
