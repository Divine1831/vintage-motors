"use client";

import React, { useState } from "react";
import { formatNaira, DEALERSHIP } from "@/lib/constants";
import {
  Upload,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  DollarSign,
  Car,
  Clock,
  Sparkles,
  MessageCircle
} from "lucide-react";

export default function SellYourCarPage() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("2021");
  const [mileage, setMileage] = useState("");
  const [transmission, setTransmission] = useState("Automatic");
  const [fuelType, setFuelType] = useState("Petrol");
  const [condition, setCondition] = useState("Foreign used");
  const [expectedPrice, setExpectedPrice] = useState("");
  const [description, setDescription] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const priceNum = parseInt(expectedPrice.replace(/[^0-9]/g, ""), 10);
    const mileageNum = parseInt(mileage.replace(/[^0-9]/g, ""), 10) || 0;
    const yearNum = parseInt(year, 10);

    if (!fullName || !phone || !brand || !model || !yearNum || !priceNum) {
      setError("Please complete all required fields including your contact info, vehicle details, and expected price.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/sell-car", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          email,
          brand,
          model,
          year: yearNum,
          mileage: mileageNum,
          transmission,
          fuelType,
          condition,
          expectedPrice: priceNum,
          description,
          photoUrls: photoUrl ? [photoUrl] : []
        })
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to submit vehicle valuation details.");
      }

      setSuccess(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Submission failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#F7F6F2] min-h-screen py-8 sm:py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#B39463] uppercase mb-2">
            <DollarSign className="w-4 h-4" />
            <span>Outright Buyout & Consignment</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#111111] tracking-tight">
            Sell Your Luxury Car
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#666666] max-w-xl mx-auto">
            Get an honest, premium market valuation for your luxury vehicle from Vintage Luxury Motors. Fast appraisal, direct bank settlement, or premium showroom consignment.
          </p>
        </div>

        {/* 3 Step Process Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <div className="bg-white rounded-2xl p-5 border border-[#E1DED7] shadow-sm">
            <span className="w-7 h-7 rounded-full bg-[#111111] text-white text-xs font-bold flex items-center justify-center mb-3">
              1
            </span>
            <h4 className="font-bold text-sm text-[#111111]">Submit Details</h4>
            <p className="text-xs text-[#666666] mt-1">
              Provide mileage, condition, customs duty status, and expected price below.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#E1DED7] shadow-sm">
            <span className="w-7 h-7 rounded-full bg-[#B39463] text-white text-xs font-bold flex items-center justify-center mb-3">
              2
            </span>
            <h4 className="font-bold text-sm text-[#111111]">Physical Inspection</h4>
            <p className="text-xs text-[#666666] mt-1">
              Our master mechanics conduct a 160-point evaluation at our VI showroom.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#E1DED7] shadow-sm">
            <span className="w-7 h-7 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center mb-3">
              3
            </span>
            <h4 className="font-bold text-sm text-[#111111]">Same-Day Payout</h4>
            <p className="text-xs text-[#666666] mt-1">
              Immediate bank wire transfer upon verified paperwork clearance and handover.
            </p>
          </div>
        </div>

        {success ? (
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E1DED7] text-center shadow-lg space-y-5">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#111111]">
              Vehicle Appraisal Request Lodged
            </h3>
            <p className="text-xs sm:text-sm text-[#555555] max-w-lg mx-auto leading-relaxed">
              Thank you, <strong>{fullName}</strong>. Our senior vehicle valuation officer has received your submission for the <strong>{year} {brand} {model}</strong>. We will review the specs against current Lagos market demand and call you shortly.
            </p>

            <div className="p-4 bg-[#F7F6F2] rounded-2xl border border-[#E1DED7] text-left text-xs text-[#666666] max-w-md mx-auto space-y-1">
              <p className="font-semibold text-[#111111]">Handover Reminder:</p>
              <p>• Submitting a vehicle does not constitute an automatic buyout guarantee.</p>
              <p>• Final offer requires physical inspection and customs document verification.</p>
            </div>

            <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={`https://wa.me/${DEALERSHIP.whatsappNumber}?text=${encodeURIComponent(
                  `Hello Vintage Luxury Motors! I just submitted my ${year} ${brand} ${model} for sale. Expected price: ₦${expectedPrice}. Name: ${fullName}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-full text-xs font-semibold hover:bg-[#20be5b] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Follow Up on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => setSuccess(false)}
                className="bg-[#111111] text-white px-6 py-3 rounded-full text-xs font-semibold hover:bg-[#202020] transition-colors"
              >
                Submit Another Vehicle
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E1DED7] shadow-sm space-y-6"
          >
            {error && (
              <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <h3 className="text-lg font-bold text-[#111111] mb-1">
                Owner Contact Details
              </h3>
              <p className="text-xs text-[#777777] mb-4">
                Where our appraisal team should send your valuation report.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Chief / Dr. / Mr."
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-[#F7F6F2] border border-[#E1DED7] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                  />
                </div>
                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Phone / WhatsApp <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+234 ..."
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#F7F6F2] border border-[#E1DED7] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                  />
                </div>
                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#F7F6F2] border border-[#E1DED7] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                  />
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#F0EFEA]">
              <h3 className="text-lg font-bold text-[#111111] mb-1">
                Vehicle Specifications
              </h3>
              <p className="text-xs text-[#777777] mb-4">
                Be as detailed as possible to receive an accurate pre-inspection appraisal.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Brand / Make <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Mercedes-Benz, Lexus"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    className="w-full bg-[#F7F6F2] border border-[#E1DED7] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                  />
                </div>
                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Model & Trim <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. GLE 450 4MATIC"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    className="w-full bg-[#F7F6F2] border border-[#E1DED7] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                  />
                </div>
                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Year of Manufacture <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    min={2005}
                    max={2026}
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="w-full bg-[#F7F6F2] border border-[#E1DED7] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs mt-4">
                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Odometer Mileage (km)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 35,000"
                    value={mileage}
                    onChange={(e) => setMileage(e.target.value)}
                    className="w-full bg-[#F7F6F2] border border-[#E1DED7] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                  />
                </div>

                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Transmission
                  </label>
                  <select
                    value={transmission}
                    onChange={(e) => setTransmission(e.target.value)}
                    className="w-full bg-[#F7F6F2] border border-[#E1DED7] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                  >
                    <option value="Automatic">Automatic</option>
                    <option value="Manual">Manual</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Fuel Type
                  </label>
                  <select
                    value={fuelType}
                    onChange={(e) => setFuelType(e.target.value)}
                    className="w-full bg-[#F7F6F2] border border-[#E1DED7] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                  >
                    <option value="Petrol">Petrol</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="Diesel">Diesel</option>
                    <option value="Electric">Electric</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Condition
                  </label>
                  <select
                    value={condition}
                    onChange={(e) => setCondition(e.target.value)}
                    className="w-full bg-[#F7F6F2] border border-[#E1DED7] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                  >
                    <option value="Foreign used">Foreign used (Direct Import)</option>
                    <option value="Locally used">Clean Nigerian Used</option>
                    <option value="Brand new">Brand New (Zero Mileage)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs mt-4">
                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Expected Selling Price (₦) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 75,000,000"
                    value={expectedPrice}
                    onChange={(e) => setExpectedPrice(e.target.value)}
                    className="w-full bg-[#F7F6F2] border border-[#E1DED7] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                  />
                </div>

                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Photo URL (Exterior / Interior)
                  </label>
                  <input
                    type="url"
                    placeholder="https://..."
                    value={photoUrl}
                    onChange={(e) => setPhotoUrl(e.target.value)}
                    className="w-full bg-[#F7F6F2] border border-[#E1DED7] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-[#444444] font-medium mb-1 text-xs">
                  Vehicle History & Extra Features
                </label>
                <textarea
                  rows={3}
                  placeholder="e.g. Clean CARFAX / AutoCheck, panoramic roof, rear entertainment, full customs SGD available, garaged in Ikoyi..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-[#F7F6F2] border border-[#E1DED7] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-[#F0EFEA] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-[11px] text-[#777777]">
                Notice: Submitting a vehicle does not guarantee purchase. All cars undergo physical inspection and customs document verification.
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto bg-[#111111] hover:bg-[#202020] disabled:bg-gray-400 text-white px-8 py-3.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-colors shadow-md"
              >
                {loading ? "Submitting for Valuation..." : "Submit Vehicle For Appraisal"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
