"use client";

import React, { useState } from "react";
import { useShowroom } from "@/context/ShowroomContext";
import { DEALERSHIP } from "@/lib/constants";
import { X, Search, CheckCircle2, AlertCircle, MessageCircle } from "lucide-react";

export function CarFinderModal() {
  const { isFinderModalOpen, closeFinderModal } = useShowroom();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [desiredBrand, setDesiredBrand] = useState("");
  const [desiredModel, setDesiredModel] = useState("");
  const [yearPreference, setYearPreference] = useState("");
  const [budget, setBudget] = useState("");
  const [notes, setNotes] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isFinderModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName || !phone || !desiredBrand || !desiredModel) {
      setError("Please provide your name, phone, desired vehicle brand, and model.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/car-finder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          email,
          desiredBrand,
          desiredModel,
          yearPreference,
          budget,
          notes
        })
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to submit vehicle sourcing request.");
      }

      setSuccess(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const resetAndClose = () => {
    setSuccess(false);
    setError(null);
    setFullName("");
    setPhone("");
    setEmail("");
    setDesiredBrand("");
    setDesiredModel("");
    setYearPreference("");
    setBudget("");
    setNotes("");
    closeFinderModal();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative bg-[#F7F6F2] rounded-3xl max-w-lg w-full border border-[#E1DED7] shadow-2xl p-6 sm:p-8 overflow-hidden text-[#111111]">
        <button
          onClick={resetAndClose}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-[#EAE8E1] text-[#202020] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {success ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-16 h-16 bg-amber-100 text-amber-800 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h3 className="text-2xl font-bold text-[#111111]">Vehicle Request Received</h3>
            <p className="text-xs text-[#555555] max-w-sm mx-auto leading-relaxed">
              Our bespoke procurement team has logged your search for <strong>{desiredBrand} {desiredModel}</strong>. We will scour our direct auction channels in North America, Europe, and vetted private collections across Nigeria.
            </p>

            <div className="pt-2 flex flex-col gap-2.5">
              <a
                href={`https://wa.me/${DEALERSHIP.whatsappNumber}?text=${encodeURIComponent(
                  `Hello Vintage Luxury Motors! I just submitted a bespoke car finder request for ${desiredBrand} ${desiredModel} (${budget}). Name: ${fullName}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 rounded-full text-xs font-semibold hover:bg-[#20be5b] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Notify Procurement on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={resetAndClose}
                className="w-full bg-[#111111] text-white py-3 rounded-full text-xs font-semibold hover:bg-[#202020] transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <span className="text-[11px] font-bold tracking-[0.2em] text-[#B39463] uppercase">
                Bespoke Sourcing Concierge
              </span>
              <h2 className="text-2xl font-bold text-[#111111] mt-1">
                Can't see the car you want? We'll find it.
              </h2>
              <p className="text-xs text-[#666666] mt-1">
                Tell us your exact target model, preferred trim, year, and budget.
              </p>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Desired Brand <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Mercedes-Benz, Lexus"
                    value={desiredBrand}
                    onChange={(e) => setDesiredBrand(e.target.value)}
                    className="w-full bg-white border border-[#E1DED7] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                  />
                </div>
                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Model / Trim <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. G 63 AMG, RX 350 F Sport"
                    value={desiredModel}
                    onChange={(e) => setDesiredModel(e.target.value)}
                    className="w-full bg-white border border-[#E1DED7] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Year Preference
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 2021 – 2024"
                    value={yearPreference}
                    onChange={(e) => setYearPreference(e.target.value)}
                    className="w-full bg-white border border-[#E1DED7] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                  />
                </div>
                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Target Budget (₦)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. ₦80M – ₦120M"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full bg-white border border-[#E1DED7] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Your Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-white border border-[#E1DED7] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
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
                    className="w-full bg-white border border-[#E1DED7] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#444444] font-medium mb-1">
                  Specific Options, Color, or Interior Requirements
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Obsidian black exterior, red leather interior, low mileage under 30k km..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-white border border-[#E1DED7] rounded-xl px-3 py-2 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#111111] text-white hover:bg-[#202020] disabled:bg-gray-400 py-3 rounded-full font-semibold text-xs tracking-wider uppercase transition-colors shadow-sm"
                >
                  {loading ? "Lodging Sourcing Request..." : "Request a Car"}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
