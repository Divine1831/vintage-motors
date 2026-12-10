"use client";

import React, { useState } from "react";
import { DEALERSHIP } from "@/lib/constants";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ArrowRight
} from "lucide-react";

export default function ContactPage() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Vehicle Enquiry");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName || !phone || !message) {
      setError("Please provide your full name, phone number, and message.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          email,
          subject,
          message
        })
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to submit enquiry.");
      }

      setSuccess(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#F7F6F2] min-h-screen py-8 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#B39463] uppercase mb-2">
            <Sparkles className="w-4 h-4" />
            <span>Showroom Concierge</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#111111] tracking-tight">
            Contact Vintage Luxury Motors
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#666666] leading-relaxed">
            Whether you want to inspect a vehicle in stock, discuss bespoke international procurement, or evaluate trade-in options, our team is at your service.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Contact Info & Showroom Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E1DED7] shadow-sm space-y-6">
              <h3 className="text-xl font-bold text-[#111111]">
                Victoria Island Flagship
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-[#444444]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#B39463] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#111111] block mb-0.5">Showroom Address</strong>
                    <p className="leading-relaxed text-[#666666]">{DEALERSHIP.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#B39463] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#111111] block mb-0.5">Showroom Hours</strong>
                    <p className="text-[#666666]">{DEALERSHIP.openingHours}</p>
                    <p className="text-[#888888] text-[11px] mt-0.5">{DEALERSHIP.openingHoursSunday}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#B39463] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#111111] block mb-0.5">Telephone</strong>
                    <a href={`tel:${DEALERSHIP.phone}`} className="text-[#111111] hover:text-[#B39463] font-medium">
                      {DEALERSHIP.phoneFormatted}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#B39463] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#111111] block mb-0.5">Email Inquiries</strong>
                    <a href={`mailto:${DEALERSHIP.email}`} className="text-[#111111] hover:text-[#B39463]">
                      {DEALERSHIP.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#F0EFEA] space-y-3">
                <a
                  href={`https://wa.me/${DEALERSHIP.whatsappNumber}?text=${encodeURIComponent(
                    "Hello Vintage Luxury Motors! I am contacting your showroom regarding an enquiry."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 rounded-2xl text-xs font-semibold hover:bg-[#20be5b] transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat with Showroom on WhatsApp</span>
                </a>

                <a
                  href={`tel:${DEALERSHIP.phone}`}
                  className="w-full flex items-center justify-center gap-2 bg-[#111111] text-white py-3 rounded-2xl text-xs font-semibold hover:bg-[#202020] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {DEALERSHIP.phoneFormatted}</span>
                </a>
              </div>
            </div>

            {/* Inspection Guarantee Card */}
            <div className="bg-[#111111] text-white rounded-3xl p-6 sm:p-8 border border-[#222222]">
              <span className="text-[11px] font-bold tracking-widest uppercase text-[#B39463] block mb-2">
                Buyer Protection
              </span>
              <h4 className="text-lg font-bold text-white mb-2">
                100% Genuine Customs SGD Verification
              </h4>
              <p className="text-xs text-[#AAAAAA] leading-relaxed">
                We supply physical customs Single Goods Declaration (SGD) receipts, bank assessment slips, and vehicle inspection forms with every vehicle prior to payment execution.
              </p>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-[#E1DED7] shadow-sm">
            <h3 className="text-2xl font-bold text-[#111111] mb-2">
              Send an Enquiry
            </h3>
            <p className="text-xs text-[#666666] mb-6">
              Our Victoria Island automotive sales managers reply promptly during business hours.
            </p>

            {success ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="text-2xl font-bold text-[#111111]">
                  Enquiry Transmitted Successfully
                </h4>
                <p className="text-xs sm:text-sm text-[#555555] max-w-md mx-auto leading-relaxed">
                  Thank you, <strong>{fullName}</strong>. Your message regarding <em>{subject}</em> has been assigned to our relationship desk. A representative will contact you via {phone}.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => {
                      setSuccess(false);
                      setMessage("");
                    }}
                    className="bg-[#111111] text-white px-6 py-2.5 rounded-full text-xs font-semibold hover:bg-[#202020] transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                {error && (
                  <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Chief / Dr. / Mr. / Mrs."
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-[#F7F6F2] border border-[#E1DED7] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#444444] font-medium mb-1">
                      Phone Number / WhatsApp <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+234 800 000 0000"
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
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#F7F6F2] border border-[#E1DED7] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Subject
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-[#F7F6F2] border border-[#E1DED7] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                  >
                    <option value="Vehicle Availability & Price">Vehicle Availability & Price</option>
                    <option value="Private Viewing Appointment">Private Viewing Appointment</option>
                    <option value="Customs Duty & Documentation Check">Customs Duty & Documentation Check</option>
                    <option value="Auto Financing & Lease Terms">Auto Financing & Lease Terms</option>
                    <option value="Sell / Consign My Vehicle">Sell / Consign My Vehicle</option>
                    <option value="Bespoke Overseas Procurement">Bespoke Overseas Procurement</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Message / Inquiries <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us what you're looking for or details about the vehicle you wish to inspect..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-[#F7F6F2] border border-[#E1DED7] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#111111] hover:bg-[#202020] disabled:bg-gray-400 text-white py-3.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-colors shadow-md"
                  >
                    {loading ? "Transmitting Enquiry..." : "Submit Showroom Enquiry"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
