"use client";

import React, { useState } from "react";
import { formatNaira, DEALERSHIP } from "@/lib/constants";
import { Calculator, ShieldCheck, ArrowRight, MessageCircle } from "lucide-react";

interface FinancingCalculatorProps {
  initialPrice?: number;
  vehicleTitle?: string;
}

export function FinancingCalculator({
  initialPrice = 120000000,
  vehicleTitle
}: FinancingCalculatorProps) {
  const [price, setPrice] = useState(initialPrice);
  const [downPaymentPercent, setDownPaymentPercent] = useState(30); // 30% deposit
  const [months, setMonths] = useState(24); // 24 months
  const [interestRate, setInterestRate] = useState(18); // 18% annual bank financing rate

  const depositAmount = Math.round((price * downPaymentPercent) / 100);
  const principal = price - depositAmount;

  // Monthly interest calculation
  const monthlyRate = interestRate / 100 / 12;
  const monthlyPayment =
    monthlyRate > 0
      ? Math.round(
          (principal * (monthlyRate * Math.pow(1 + monthlyRate, months))) /
            (Math.pow(1 + monthlyRate, months) - 1)
        )
      : Math.round(principal / months);

  const totalPayment = monthlyPayment * months + depositAmount;
  const totalInterest = totalPayment - price;

  return (
    <div className="bg-white rounded-3xl border border-[#E1DED7] p-6 sm:p-10 shadow-sm">
      <div className="flex items-center space-x-2 text-xs font-bold tracking-[0.2em] text-[#B39463] uppercase mb-2">
        <Calculator className="w-4 h-4" />
        <span>Financing Estimation Engine</span>
      </div>
      <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
        Calculate Your Monthly Instalments
      </h3>
      <p className="mt-1 text-xs sm:text-sm text-[#666666]">
        {vehicleTitle ? `Estimated terms for ${vehicleTitle}` : "Transparent installment planning with verified partner financial institutions."}
      </p>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Sliders & Inputs */}
        <div className="lg:col-span-7 space-y-6">
          {/* Price input */}
          <div>
            <div className="flex justify-between items-baseline mb-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#444444]">
                Vehicle Price (₦)
              </label>
              <span className="text-lg font-bold text-[#111111]">{formatNaira(price)}</span>
            </div>
            <input
              type="range"
              min={25000000}
              max={350000000}
              step={1000000}
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full accent-[#111111] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[#888888] mt-1">
              <span>₦25,000,000</span>
              <span>₦350,000,000+</span>
            </div>
          </div>

          {/* Deposit Percent */}
          <div>
            <div className="flex justify-between items-baseline mb-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#444444]">
                Initial Deposit ({downPaymentPercent}%)
              </label>
              <span className="text-base font-bold text-[#B39463]">
                {formatNaira(depositAmount)}
              </span>
            </div>
            <input
              type="range"
              min={10}
              max={60}
              step={5}
              value={downPaymentPercent}
              onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
              className="w-full accent-[#111111] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[#888888] mt-1">
              <span>10% min</span>
              <span>30% recommended</span>
              <span>60% max</span>
            </div>
          </div>

          {/* Repayment Period */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#444444] mb-2.5">
              Repayment Duration
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[12, 24, 36, 48].map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setMonths(term)}
                  className={`py-2.5 rounded-2xl text-xs font-semibold border transition-all ${
                    months === term
                      ? "bg-[#111111] text-white border-[#111111] shadow-sm"
                      : "bg-[#F7F6F2] text-[#444444] border-[#E1DED7] hover:border-[#111111]"
                  }`}
                >
                  {term} Months
                </button>
              ))}
            </div>
          </div>

          {/* Interest Rate */}
          <div>
            <div className="flex justify-between items-baseline mb-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#444444]">
                Annual Interest Rate
              </label>
              <span className="text-sm font-bold text-[#111111]">{interestRate}% p.a.</span>
            </div>
            <input
              type="range"
              min={12}
              max={28}
              step={0.5}
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full accent-[#111111] cursor-pointer"
            />
            <p className="text-[11px] text-[#888888] mt-1">
              Standard commercial auto lease rates in Nigeria range between 15% and 22% depending on credit rating and corporate structure.
            </p>
          </div>
        </div>

        {/* Calculation Summary Card */}
        <div className="lg:col-span-5 bg-[#F7F6F2] rounded-3xl p-6 sm:p-8 border border-[#E1DED7] flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#777777]">
              Estimated Monthly Repayment
            </span>
            <div className="text-3xl sm:text-4xl font-black text-[#111111] mt-2 mb-1">
              {formatNaira(monthlyPayment)}
              <span className="text-xs font-medium text-[#777777]"> / month</span>
            </div>
            <p className="text-[11px] text-[#B39463] font-medium">
              Over {months} monthly instalments
            </p>

            <div className="mt-6 pt-6 border-t border-[#E1DED7] space-y-3 text-xs">
              <div className="flex justify-between text-[#555555]">
                <span>Down payment:</span>
                <strong className="text-[#111111]">{formatNaira(depositAmount)}</strong>
              </div>
              <div className="flex justify-between text-[#555555]">
                <span>Amount to finance:</span>
                <strong className="text-[#111111]">{formatNaira(principal)}</strong>
              </div>
              <div className="flex justify-between text-[#555555]">
                <span>Total estimated interest:</span>
                <strong className="text-[#111111]">{formatNaira(totalInterest)}</strong>
              </div>
              <div className="flex justify-between text-[#555555] pt-2 border-t border-[#E1DED7]">
                <span className="font-semibold text-[#111111]">Total estimated cost:</span>
                <strong className="font-bold text-[#111111]">{formatNaira(totalPayment)}</strong>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#E1DED7] space-y-3">
            <a
              href={`https://wa.me/${DEALERSHIP.whatsappNumber}?text=${encodeURIComponent(
                `Hello Vintage Luxury Motors! I would like to discuss financing options for a vehicle valued at ${formatNaira(
                  price
                )} with an initial deposit of ${formatNaira(depositAmount)} over ${months} months.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#111111] hover:bg-[#202020] text-white py-3 rounded-full text-xs font-semibold tracking-wide uppercase transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>Discuss Financing on WhatsApp</span>
            </a>

            <div className="flex items-start gap-2 text-[11px] text-[#777777] leading-tight">
              <ShieldCheck className="w-3.5 h-3.5 text-[#B39463] shrink-0 mt-0.5" />
              <span>
                Calculation represents an estimate. Final APR and deposit requirements are determined by the financing institution upon official credit assessment.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
