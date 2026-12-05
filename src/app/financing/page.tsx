import React from "react";
import { FinancingCalculator } from "@/components/FinancingCalculator";
import { DEALERSHIP } from "@/lib/constants";
import {
  CreditCard,
  ShieldCheck,
  FileCheck2,
  Building2,
  CheckCircle2,
  Sparkles,
  MessageCircle,
  Clock
} from "lucide-react";

export const metadata = {
  title: "Auto Financing & Lease Calculator | Vintage Luxury Motors",
  description:
    "Transparent luxury car financing, installment structures, and asset lease options in Nigeria with Vintage Luxury Motors."
};

export default function FinancingPage() {
  const steps = [
    {
      step: "01",
      title: "Select Vehicle & Calculate Terms",
      description: "Choose your desired model from our Victoria Island showroom and adjust your deposit and repayment tenor using our calculator."
    },
    {
      step: "02",
      title: "Document Verification",
      description: "Submit standard KYC documentation, 6 months bank statement, and corporate or personal proof of income to our finance partners."
    },
    {
      step: "03",
      title: "Lender Approval & Offer",
      description: "Receive pre-approval within 48 to 72 business hours with transparent monthly repayments and competitive annual interest rates."
    },
    {
      step: "04",
      title: "Deposit & Handover",
      description: "Pay the agreed equity contribution, execute comprehensive insurance, and take delivery of your vehicle with verified documentation."
    }
  ];

  const requirements = [
    "Valid Government-issued ID (International Passport / NIN)",
    "6 Months Corporate or Salary Bank Statements",
    "Proof of Address / Utility Bill (Not older than 3 months)",
    "CAC Documentation (For corporate and SME applications)",
    "Clean Credit Bureau Rating (CRC / CRMS)"
  ];

  return (
    <div className="bg-[#F7F6F2] min-h-screen py-8 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#B39463] uppercase mb-2">
            <CreditCard className="w-4 h-4" />
            <span>Structured Auto Financing</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#111111] tracking-tight">
            Luxury Vehicle Financing
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#666666] leading-relaxed">
            Drive your dream vehicle today with structured repayment terms. We collaborate with Nigeria's leading commercial banks and licensed auto asset finance companies.
          </p>
        </div>

        {/* Interactive Calculator Section */}
        <div className="mb-16">
          <FinancingCalculator initialPrice={120000000} />
        </div>

        {/* 4 Steps Journey */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <span className="text-xs font-bold tracking-[0.2em] text-[#B39463] uppercase">
              The Financing Journey
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] mt-1">
              How Auto Financing Works at Vintage Luxury Motors
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((st) => (
              <div
                key={st.step}
                className="bg-white rounded-3xl p-6 border border-[#E1DED7] shadow-sm flex flex-col justify-between"
              >
                <div>
                  <span className="text-3xl font-black text-[#B39463] mb-3 block">
                    {st.step}
                  </span>
                  <h3 className="text-base font-bold text-[#111111] mb-2">
                    {st.title}
                  </h3>
                  <p className="text-xs text-[#666666] leading-relaxed">
                    {st.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Requirements & Transparency */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-[#E1DED7] shadow-sm">
            <h3 className="text-xl font-bold text-[#111111] mb-2">
              Standard Documentation Requirements
            </h3>
            <p className="text-xs text-[#666666] mb-6">
              Our partner financial institutions require the following documentation to assess eligibility:
            </p>

            <div className="space-y-3">
              {requirements.map((req, i) => (
                <div key={i} className="flex items-start gap-3 text-xs text-[#333333]">
                  <CheckCircle2 className="w-4 h-4 text-[#B39463] shrink-0 mt-0.5" />
                  <span>{req}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[#F0EFEA] text-[11px] text-[#777777] leading-relaxed">
              * Vintage Luxury Motors does not act as a direct lender or depository institution. All financing approvals, APR percentages, and collateral arrangements are evaluated independently by accredited financial partners.
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#111111] text-white rounded-3xl p-6 sm:p-10 border border-[#222222] shadow-xl">
            <span className="text-xs font-bold tracking-[0.2em] text-[#B39463] uppercase">
              Dedicated Advisory
            </span>
            <h3 className="text-2xl font-bold text-white mt-1 mb-3">
              Speak With Our Finance Desk
            </h3>
            <p className="text-xs text-[#AAAAAA] leading-relaxed mb-6">
              Need assistance structuring a corporate fleet purchase or calculating custom equity terms? Our Victoria Island relationship managers are on hand.
            </p>

            <div className="space-y-3 text-xs text-[#CCCCCC] mb-8">
              <div className="flex items-center gap-2.5">
                <Building2 className="w-4 h-4 text-[#B39463]" />
                <span>Corporate & Individual Financing</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#B39463]" />
                <span>Fast 48-Hour Turnaround Window</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#B39463]" />
                <span>Comprehensive Asset Insurance Included</span>
              </div>
            </div>

            <a
              href={`https://wa.me/${DEALERSHIP.whatsappNumber}?text=${encodeURIComponent(
                "Hello Vintage Luxury Motors! I would like to speak with a finance officer regarding vehicle installment options."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-[#25D366] text-white py-3.5 rounded-full text-xs font-semibold hover:bg-[#20be5b] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Connect with Finance Concierge</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
