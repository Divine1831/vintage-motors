"use client";

import React, { useState } from "react";
import { useShowroom } from "@/context/ShowroomContext";
import { DEALERSHIP, formatNaira } from "@/lib/constants";
import { X, Calendar, Clock, CheckCircle2, ShieldCheck, MessageCircle, AlertCircle } from "lucide-react";
import { VehicleImage } from "@/components/VehicleImage";

export function ViewingModal() {
  const { isViewingModalOpen, closeViewingModal, selectedViewingCar } = useShowroom();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("11:00 AM");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isViewingModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName || !phone || !preferredDate || !preferredTime) {
      setError("Please complete your full name, phone number, viewing date, and time.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/viewings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          vehicleId: selectedViewingCar?.id || null,
          vehicleTitle: selectedViewingCar ? `${selectedViewingCar.year} ${selectedViewingCar.title}` : "General Showroom Viewing",
          fullName,
          phone,
          email,
          preferredDate,
          preferredTime,
          message
        })
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to submit viewing appointment request.");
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
    setPreferredDate("");
    setMessage("");
    closeViewingModal();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative bg-[#F7F6F2] rounded-3xl max-w-lg w-full border border-[#E1DED7] shadow-2xl p-6 sm:p-8 overflow-hidden text-[#111111]">
        {/* Close button */}
        <button
          onClick={resetAndClose}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-[#EAE8E1] text-[#202020] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {success ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-16 h-16 bg-green-100 text-green-700 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h3 className="text-2xl font-bold text-[#111111]">Viewing Request Lodged</h3>
            <div className="bg-white p-4 rounded-2xl border border-[#E1DED7] text-left text-xs space-y-2 text-[#555555]">
              <p className="font-semibold text-[#111111] text-sm">Appointment Pending Confirmation</p>
              <p>
                Thank you, <strong>{fullName}</strong>. Your requested date for{" "}
                <strong>{preferredDate} at {preferredTime}</strong> has been logged with our Victoria Island showroom concierge.
              </p>
              <p className="text-[#888888] italic">
                * Note: A viewing request is not an automatic booking. Our team will contact you via {phone} to verify availability and vehicle status.
              </p>
            </div>

            <div className="pt-2 flex flex-col gap-2.5">
              <a
                href={`https://wa.me/${DEALERSHIP.whatsappNumber}?text=${encodeURIComponent(
                  `Hello Vintage Luxury Motors! I just submitted a viewing request for ${
                    selectedViewingCar?.title || "a showroom visit"
                  } on ${preferredDate}. Name: ${fullName}, Phone: ${phone}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 rounded-full text-xs font-semibold hover:bg-[#20be5b] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Confirm Instantly via WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={resetAndClose}
                className="w-full bg-[#111111] text-white py-3 rounded-full text-xs font-semibold hover:bg-[#202020] transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <span className="text-[11px] font-bold tracking-[0.2em] text-[#B39463] uppercase">
                Private Viewing Session
              </span>
              <h2 className="text-2xl font-bold text-[#111111] mt-1">
                Book a Viewing
              </h2>
              <p className="text-xs text-[#666666] mt-1">
                Experience the craftsmanship in person at our Victoria Island flagship dealership.
              </p>
            </div>

            {selectedViewingCar && (
              <div className="mb-5 bg-white p-3.5 rounded-2xl border border-[#E1DED7] flex items-center space-x-3">
                <span className="block w-16 h-12 rounded-xl overflow-hidden shrink-0">
                  <VehicleImage
                    src={selectedViewingCar.images[0]}
                    brand={selectedViewingCar.brand}
                    bodyType={selectedViewingCar.bodyType}
                    alt={selectedViewingCar.title}
                    width={160}
                    ratio={4 / 3}
                    sizes="64px"
                  />
                </span>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold text-[#111111] truncate">
                    {selectedViewingCar.year} {selectedViewingCar.title}
                  </h4>
                  <p className="text-xs text-[#B39463] font-semibold">
                    {formatNaira(selectedViewingCar.price)}
                  </p>
                </div>
              </div>
            )}

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-[#444444] font-medium mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Chief Adeleke Johnson"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-white border border-[#E1DED7] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Phone / WhatsApp <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+234 800 000 0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-white border border-[#E1DED7] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                  />
                </div>
                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white border border-[#E1DED7] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Preferred Date <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().split("T")[0]}
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full bg-white border border-[#E1DED7] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Preferred Time <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full bg-white border border-[#E1DED7] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                  >
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:30 AM">11:30 AM</option>
                    <option value="1:00 PM">1:00 PM</option>
                    <option value="2:30 PM">2:30 PM</option>
                    <option value="4:00 PM">4:00 PM</option>
                    <option value="5:30 PM">5:30 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[#444444] font-medium mb-1">
                  Special Notes or Requirements
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Need customs verification check, trading in existing vehicle..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-white border border-[#E1DED7] rounded-xl px-3.5 py-2 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#111111] text-white hover:bg-[#202020] disabled:bg-gray-400 py-3 rounded-full font-semibold text-xs tracking-wide uppercase transition-colors shadow-sm"
                >
                  {loading ? "Submitting Request..." : "Request Viewing Session"}
                </button>
              </div>

              <p className="text-[11px] text-[#777777] text-center">
                Submissions do not constitute a confirmed purchase or reserved holding until deposit is verified.
              </p>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
