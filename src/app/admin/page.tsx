"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { formatNaira, formatMileage } from "@/lib/constants";
import { CarImage } from "@/components/CarImage";
import { primaryImage } from "@/lib/images";
import {
  Car,
  Calendar,
  DollarSign,
  Search,
  Plus,
  Trash2,
  CheckCircle2,
  Clock,
  ShieldCheck,
  RefreshCw,
  ExternalLink,
  MessageCircle,
  AlertCircle,
  Eye,
  Lock,
  LogOut
} from "lucide-react";

interface AdminStats {
  totalVehicles: number;
  inStock: number;
  reserved: number;
  sold: number;
  totalViewings: number;
  pendingViewings: number;
  sellSubmissions: number;
  carFindRequests: number;
  enquiries: number;
}

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<
    "vehicles" | "viewings" | "sellSubmissions" | "finder" | "enquiries"
  >("vehicles");

  const [stats, setStats] = useState<AdminStats | null>(null);
  const [vehiclesList, setVehiclesList] = useState<any[]>([]);
  const [viewingsList, setViewingsList] = useState<any[]>([]);
  const [sellList, setSellList] = useState<any[]>([]);
  const [finderList, setFinderList] = useState<any[]>([]);
  const [enquiriesList, setEnquiriesList] = useState<any[]>([]);

  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [showAddCarModal, setShowAddCarModal] = useState(false);

  // New vehicle form state
  const [newTitle, setNewTitle] = useState("");
  const [newBrand, setNewBrand] = useState("Mercedes-Benz");
  const [newModel, setNewModel] = useState("");
  const [newYear, setNewYear] = useState("2022");
  const [newPrice, setNewPrice] = useState("");
  const [newMileage, setNewMileage] = useState("");
  const [newBodyType, setNewBodyType] = useState("SUV");
  const [newEngine, setNewEngine] = useState("3.0L V6 Turbo");
  const [newExtColor, setNewExtColor] = useState("Obsidian Black");
  const [newIntColor, setNewIntColor] = useState("Black Nappa Leather");
  const [newCondition, setNewCondition] = useState("Foreign used");
  const [newImageUrl, setNewImageUrl] = useState("");
  const [newImageFiles, setNewImageFiles] = useState<File[]>([]);
  const [newDesc, setNewDesc] = useState("");
  const [creatingCar, setCreatingCar] = useState(false);

  const signOut = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    window.location.href = "/admin/login";
  };

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // Verify the Supabase admin session before touching protected endpoints.
      const sessionRes = await fetch("/api/admin/auth");
      const sessionData = await sessionRes.json();

      if (!sessionData.success || !sessionData.authenticated) {
        setAuthenticated(false);
        setLoading(false);
        return;
      }

      setAuthenticated(true);
      setAdminEmail(sessionData.email ?? null);

      const [statsRes, carsRes, viewingsRes, sellRes, finderRes, enquiriesRes] =
        await Promise.all([
          fetch("/api/admin/stats"),
          fetch("/api/vehicles?sort=newest&includeUnpublished=true"),
          fetch("/api/viewings"),
          fetch("/api/sell-car"),
          fetch("/api/car-finder"),
          fetch("/api/enquiries")
        ]);

      const [sData, cData, vData, selData, fData, eData] = await Promise.all([
        statsRes.json(),
        carsRes.json(),
        viewingsRes.json(),
        sellRes.json(),
        finderRes.json(),
        enquiriesRes.json()
      ]);

      if (sData.success) setStats(sData.stats);
      if (cData.success) setVehiclesList(cData.vehicles);
      if (vData.success) setViewingsList(vData.viewings);
      if (selData.success) setSellList(selData.submissions);
      if (fData.success) setFinderList(fData.requests);
      if (eData.success) setEnquiriesList(eData.enquiries);
    } catch (e) {
      console.error("Dashboard fetch error:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleCreateVehicle = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreatingCar(true);

    try {
      const res = await fetch("/api/vehicles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newTitle || `${newBrand} ${newModel}`,
          brand: newBrand,
          model: newModel,
          year: parseInt(newYear, 10),
          price: parseInt(newPrice.replace(/[^0-9]/g, ""), 10),
          mileage: parseInt(newMileage.replace(/[^0-9]/g, ""), 10) || 0,
          bodyType: newBodyType,
          engine: newEngine,
          exteriorColor: newExtColor,
          interiorColor: newIntColor,
          condition: newCondition,
          description: newDesc || `${newYear} ${newBrand} ${newModel} foreign-used in pristine condition.`,
          images: newImageUrl ? [newImageUrl] : ["https://images.pexels.com/photos/6131009/pexels-photo-6131009.jpeg"]
        })
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        alert(data.error || "Failed to create vehicle");
        return;
      }

      if (newImageFiles.length && data.vehicle?.id) {
        for (const file of newImageFiles) {
          const form = new FormData();
          form.append("file", file);
          form.append("vehicle_id", String(data.vehicle.id));
          const upload = await fetch("/api/vehicle-images", { method: "POST", body: form });
          const uploadData = await upload.json();
          if (!upload.ok || !uploadData.success) {
            alert(uploadData.error || `Vehicle saved, but ${file.name} could not be uploaded.`);
          }
        }
      }

      setShowAddCarModal(false);
      // Reset form
      setNewTitle("");
      setNewModel("");
      setNewPrice("");
      setNewMileage("");
      setNewImageUrl("");
      setNewDesc("");
      fetchDashboardData();
    } catch (err) {
      alert("Error adding vehicle");
    } finally {
      setCreatingCar(false);
    }
  };

  const handleUpdateAvailability = async (slug: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/vehicles/${slug}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ availability: newStatus })
      });
      if (res.ok) fetchDashboardData();
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteVehicle = async (slug: string) => {
    if (!confirm(`Are you sure you want to delete vehicle ${slug}?`)) return;
    try {
      const res = await fetch(`/api/vehicles/${slug}`, { method: "DELETE" });
      if (res.ok) fetchDashboardData();
    } catch (e) {
      console.error(e);
    }
  };

  const handleUpdateViewingStatus = async (id: number, status: string) => {
    try {
      const res = await fetch("/api/viewings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status })
      });
      if (res.ok) fetchDashboardData();
    } catch (e) {
      console.error(e);
    }
  };

  const handleUpdateSellStatus = async (id: number, status: string) => {
    try {
      const res = await fetch("/api/sell-car", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status })
      });
      if (res.ok) fetchDashboardData();
    } catch (e) {
      console.error(e);
    }
  };

  if (authenticated === false) {
    return (
      <div className="bg-[#F7F6F2] min-h-screen py-16">
        <div className="max-w-lg mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl border border-[#E1DED7] shadow-sm p-8 sm:p-10 text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-[#F0EFEA] flex items-center justify-center mx-auto">
              <Lock className="w-6 h-6 text-[#B39463]" />
            </div>
            <h1 className="text-2xl font-extrabold text-[#111111]">Administrator Access Required</h1>
            <p className="text-xs text-[#666666] leading-relaxed">
              This console manages live dealership inventory and customer records. Please sign in with an
              authorised Supabase administrator account.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/admin/login"
                className="inline-flex items-center gap-2 bg-[#111111] hover:bg-[#202020] text-white px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <Lock className="w-4 h-4" />
                <span>Sign In</span>
              </Link>
              <Link
                href="/"
                className="inline-flex items-center bg-white border border-[#E1DED7] text-[#111111] px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-[#EAE8E1] transition-colors"
              >
                Back to Showroom
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F7F6F2] min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#E1DED7] mb-8 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold tracking-[0.2em] text-[#B39463] uppercase mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Dealership Operations Console</span>
            </div>
            <h1 className="text-3xl font-extrabold text-[#111111]">
              Vintage Luxury Motors Admin
            </h1>
            <p className="text-xs text-[#666666] mt-0.5">
              {adminEmail ? `Signed in as ${adminEmail} · ` : ""}
              Live inventory management, viewing appointment schedules, and customer inquiries.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchDashboardData}
              className="p-2.5 rounded-2xl bg-white border border-[#E1DED7] text-[#111111] hover:bg-[#EAE8E1] transition-colors"
              title="Refresh data"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </button>

            <button
              onClick={signOut}
              className="p-2.5 rounded-2xl bg-white border border-[#E1DED7] text-[#111111] hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors"
              title="Sign out of the admin console"
            >
              <LogOut className="w-4 h-4" />
            </button>

            <Link
              href="/owner/categories"
              className="inline-flex items-center gap-2 bg-white border border-[#E1DED7] text-[#111111] px-4 py-2.5 rounded-2xl text-xs font-semibold tracking-wide uppercase hover:bg-[#F0EFEA] transition-colors"
            >
              Categories
            </Link>
            <Link
              href="/owner/brands"
              className="inline-flex items-center gap-2 bg-white border border-[#E1DED7] text-[#111111] px-4 py-2.5 rounded-2xl text-xs font-semibold tracking-wide uppercase hover:bg-[#F0EFEA] transition-colors"
            >
              Manage Brands
            </Link>
            <button
              onClick={() => setShowAddCarModal(true)}
              className="inline-flex items-center gap-2 bg-[#111111] hover:bg-[#202020] text-white px-5 py-2.5 rounded-2xl text-xs font-semibold tracking-wide uppercase transition-colors shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Add Vehicle</span>
            </button>
          </div>
        </div>

        {/* Real-time Statistics Cards */}
        {stats && (
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
            <div className="bg-white rounded-2xl p-4 border border-[#E1DED7] shadow-sm">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#777777]">
                Total Vehicles
              </p>
              <p className="text-2xl font-black text-[#111111] mt-1">{stats.totalVehicles}</p>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-[#E1DED7] shadow-sm">
              <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                In Stock
              </p>
              <p className="text-2xl font-black text-emerald-600 mt-1">{stats.inStock}</p>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-[#E1DED7] shadow-sm">
              <p className="text-[10px] font-bold uppercase tracking-wider text-amber-700">
                Reserved
              </p>
              <p className="text-2xl font-black text-amber-600 mt-1">{stats.reserved}</p>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-[#E1DED7] shadow-sm">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#777777]">
                Pending Viewings
              </p>
              <p className="text-2xl font-black text-[#111111] mt-1">{stats.pendingViewings}</p>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-[#E1DED7] shadow-sm">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#777777]">
                Sell Requests
              </p>
              <p className="text-2xl font-black text-[#111111] mt-1">{stats.sellSubmissions}</p>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-[#E1DED7] shadow-sm">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#777777]">
                Car Finder
              </p>
              <p className="text-2xl font-black text-[#111111] mt-1">{stats.carFindRequests}</p>
            </div>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex border-b border-[#E1DED7] mb-6 space-x-2 overflow-x-auto no-scrollbar">
          {[
            { id: "vehicles", label: `Vehicles (${vehiclesList.length})` },
            { id: "viewings", label: `Viewing Requests (${viewingsList.length})` },
            { id: "sellSubmissions", label: `Sell Submissions (${sellList.length})` },
            { id: "finder", label: `Car Finder (${finderList.length})` },
            { id: "enquiries", label: `Inquiries (${enquiriesList.length})` }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-3 px-4 font-semibold text-xs border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? "border-[#111111] text-[#111111]"
                  : "border-transparent text-[#777777] hover:text-[#111111]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1: Vehicles Management */}
        {activeTab === "vehicles" && (
          <div className="bg-white rounded-3xl border border-[#E1DED7] shadow-sm overflow-hidden">
            <div className="p-4 sm:p-6 border-b border-[#F0EFEA] flex justify-between items-center">
              <h3 className="font-bold text-sm text-[#111111]">
                Active Showroom Fleet
              </h3>
              <span className="text-xs text-[#777777]">
                {vehiclesList.length} Vehicles in Database
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAFAFA] text-[#777777] uppercase text-[10px] font-bold tracking-wider border-b border-[#E1DED7]">
                  <tr>
                    <th className="py-3 px-4">Vehicle</th>
                    <th className="py-3 px-4">Price (₦)</th>
                    <th className="py-3 px-4">Specs</th>
                    <th className="py-3 px-4">Condition</th>
                    <th className="py-3 px-4">Availability</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0EFEA]">
                  {vehiclesList.map((car) => (
                    <tr key={car.id} className="hover:bg-[#FDFDFD]">
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-3">
                          <CarImage
                            src={primaryImage(car)}
                            alt={`${car.year} ${car.title}`}
                            fallback="car"
                            wrapperClassName="w-12 h-9 rounded-lg border border-[#E1DED7] shrink-0"
                            className="w-full h-full object-cover rounded-lg"
                          />
                          <div>
                            <span className="font-bold text-[#111111] block">
                              {car.year} {car.title}
                            </span>
                            <span className="text-[10px] text-[#777777]">
                              {car.brand} · {car.bodyType}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="py-3 px-4 font-bold text-[#111111]">
                        {formatNaira(car.price)}
                      </td>

                      <td className="py-3 px-4 text-[#555555]">
                        <div>{formatMileage(car.mileage)}</div>
                        <div className="text-[10px] text-[#777777]">{car.transmission} · {car.fuelType}</div>
                      </td>

                      <td className="py-3 px-4">
                        <span className="bg-[#F0EFEA] text-[#333333] px-2 py-0.5 rounded text-[10px] font-medium">
                          {car.condition}
                        </span>
                      </td>

                      <td className="py-3 px-4">
                        <select
                          value={car.availability}
                          onChange={(e) => handleUpdateAvailability(car.slug, e.target.value)}
                          className="bg-white border border-[#E1DED7] rounded-lg px-2 py-1 text-xs font-semibold focus:outline-none"
                        >
                          <option value="In stock">In stock</option>
                          <option value="Reserved">Reserved</option>
                          <option value="Sold">Sold</option>
                        </select>
                      </td>

                      <td className="py-3 px-4 text-right space-x-2">
                        <a
                          href={`/vehicles/${car.slug}`}
                          target="_blank"
                          rel="noreferrer"
                          className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-700 inline-block"
                          title="View live page"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>

                        <button
                          onClick={() => handleDeleteVehicle(car.slug)}
                          className="p-1.5 rounded-lg hover:bg-red-50 text-red-600 inline-block"
                          title="Delete vehicle"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Viewing Requests */}
        {activeTab === "viewings" && (
          <div className="bg-white rounded-3xl border border-[#E1DED7] shadow-sm overflow-hidden">
            <div className="p-4 sm:p-6 border-b border-[#F0EFEA]">
              <h3 className="font-bold text-sm text-[#111111]">
                Viewing & Inspection Appointments
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAFAFA] text-[#777777] uppercase text-[10px] font-bold tracking-wider border-b border-[#E1DED7]">
                  <tr>
                    <th className="py-3 px-4">Client</th>
                    <th className="py-3 px-4">Phone / WhatsApp</th>
                    <th className="py-3 px-4">Vehicle Requested</th>
                    <th className="py-3 px-4">Date & Time</th>
                    <th className="py-3 px-4">Notes</th>
                    <th className="py-3 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0EFEA]">
                  {viewingsList.map((req) => (
                    <tr key={req.id} className="hover:bg-[#FDFDFD]">
                      <td className="py-3 px-4 font-bold text-[#111111]">
                        {req.fullName}
                      </td>
                      <td className="py-3 px-4">
                        <a
                          href={`https://wa.me/${req.phone.replace(/[^0-9]/g, "")}`}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[#25D366] font-medium hover:underline flex items-center gap-1"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>{req.phone}</span>
                        </a>
                      </td>
                      <td className="py-3 px-4 font-medium text-[#111111]">
                        {req.vehicleTitle || "General Showroom"}
                      </td>
                      <td className="py-3 px-4 text-[#555555]">
                        {req.preferredDate} at {req.preferredTime}
                      </td>
                      <td className="py-3 px-4 text-[#777777] max-w-xs truncate">
                        {req.message || "No special notes"}
                      </td>
                      <td className="py-3 px-4">
                        <select
                          value={req.status}
                          onChange={(e) => handleUpdateViewingStatus(req.id, e.target.value)}
                          className="bg-white border border-[#E1DED7] rounded-lg px-2 py-1 text-xs font-semibold focus:outline-none"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Completed">Completed</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Sell Submissions */}
        {activeTab === "sellSubmissions" && (
          <div className="bg-white rounded-3xl border border-[#E1DED7] shadow-sm overflow-hidden">
            <div className="p-4 sm:p-6 border-b border-[#F0EFEA]">
              <h3 className="font-bold text-sm text-[#111111]">
                Owner Vehicle Valuations & Consignments
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAFAFA] text-[#777777] uppercase text-[10px] font-bold tracking-wider border-b border-[#E1DED7]">
                  <tr>
                    <th className="py-3 px-4">Owner</th>
                    <th className="py-3 px-4">Phone</th>
                    <th className="py-3 px-4">Car Details</th>
                    <th className="py-3 px-4">Expected Price</th>
                    <th className="py-3 px-4">Condition</th>
                    <th className="py-3 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0EFEA]">
                  {sellList.map((sub) => (
                    <tr key={sub.id} className="hover:bg-[#FDFDFD]">
                      <td className="py-3 px-4 font-bold text-[#111111]">
                        {sub.fullName}
                      </td>
                      <td className="py-3 px-4 text-[#25D366] font-medium">
                        {sub.phone}
                      </td>
                      <td className="py-3 px-4 font-semibold text-[#111111]">
                        {sub.year} {sub.brand} {sub.model}
                        <div className="text-[10px] text-[#777777]">
                          {formatMileage(sub.mileage)} · {sub.transmission}
                        </div>
                      </td>
                      <td className="py-3 px-4 font-bold text-[#111111]">
                        {formatNaira(sub.expectedPrice)}
                      </td>
                      <td className="py-3 px-4">
                        <span className="bg-[#F0EFEA] text-[#333333] px-2 py-0.5 rounded text-[10px]">
                          {sub.condition}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <select
                          value={sub.status}
                          onChange={(e) => handleUpdateSellStatus(sub.id, e.target.value)}
                          className="bg-white border border-[#E1DED7] rounded-lg px-2 py-1 text-xs font-semibold focus:outline-none"
                        >
                          <option value="Pending">Pending</option>
                          <option value="In Review">In Review</option>
                          <option value="Inspected">Inspected</option>
                          <option value="Purchased">Purchased</option>
                          <option value="Declined">Declined</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 4: Car Finder Requests */}
        {activeTab === "finder" && (
          <div className="bg-white rounded-3xl border border-[#E1DED7] shadow-sm overflow-hidden">
            <div className="p-4 sm:p-6 border-b border-[#F0EFEA]">
              <h3 className="font-bold text-sm text-[#111111]">
                Custom Sourcing & Procurement Inquiries
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAFAFA] text-[#777777] uppercase text-[10px] font-bold tracking-wider border-b border-[#E1DED7]">
                  <tr>
                    <th className="py-3 px-4">Client</th>
                    <th className="py-3 px-4">Phone</th>
                    <th className="py-3 px-4">Desired Car</th>
                    <th className="py-3 px-4">Year Preference</th>
                    <th className="py-3 px-4">Target Budget</th>
                    <th className="py-3 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0EFEA]">
                  {finderList.map((req) => (
                    <tr key={req.id} className="hover:bg-[#FDFDFD]">
                      <td className="py-3 px-4 font-bold text-[#111111]">
                        {req.fullName}
                      </td>
                      <td className="py-3 px-4 text-[#25D366] font-medium">
                        {req.phone}
                      </td>
                      <td className="py-3 px-4 font-bold text-[#111111]">
                        {req.desiredBrand} {req.desiredModel}
                      </td>
                      <td className="py-3 px-4 text-[#555555]">
                        {req.yearPreference || "Flexible"}
                      </td>
                      <td className="py-3 px-4 font-medium text-[#111111]">
                        {req.budget || "Market Rate"}
                      </td>
                      <td className="py-3 px-4">
                        <span className="bg-[#F0EFEA] text-[#333333] px-2.5 py-1 rounded-full text-[10px] font-medium">
                          {req.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 5: Enquiries */}
        {activeTab === "enquiries" && (
          <div className="bg-white rounded-3xl border border-[#E1DED7] shadow-sm overflow-hidden">
            <div className="p-4 sm:p-6 border-b border-[#F0EFEA]">
              <h3 className="font-bold text-sm text-[#111111]">
                Showroom Contact Inquiries
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAFAFA] text-[#777777] uppercase text-[10px] font-bold tracking-wider border-b border-[#E1DED7]">
                  <tr>
                    <th className="py-3 px-4">Client</th>
                    <th className="py-3 px-4">Phone / Email</th>
                    <th className="py-3 px-4">Subject</th>
                    <th className="py-3 px-4">Message</th>
                    <th className="py-3 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0EFEA]">
                  {enquiriesList.map((enq) => (
                    <tr key={enq.id} className="hover:bg-[#FDFDFD]">
                      <td className="py-3 px-4 font-bold text-[#111111]">
                        {enq.fullName}
                      </td>
                      <td className="py-3 px-4 text-[#555555]">
                        <div>{enq.phone}</div>
                        <div className="text-[10px] text-[#777777]">{enq.email}</div>
                      </td>
                      <td className="py-3 px-4 font-semibold text-[#111111]">
                        {enq.subject}
                      </td>
                      <td className="py-3 px-4 text-[#666666] max-w-sm">
                        {enq.message}
                      </td>
                      <td className="py-3 px-4">
                        <span className="bg-blue-50 text-blue-800 px-2.5 py-1 rounded-full text-[10px] font-medium">
                          {enq.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Add Vehicle Modal */}
      {showAddCarModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="relative bg-[#F7F6F2] rounded-3xl max-w-2xl w-full border border-[#E1DED7] shadow-2xl p-6 sm:p-8 overflow-hidden text-[#111111]">
            <h2 className="text-2xl font-bold text-[#111111] mb-1">
              Add New Vehicle to Showroom
            </h2>
            <p className="text-xs text-[#666666] mb-6">
              Create a new verified vehicle record for the Vintage Luxury Motors inventory.
            </p>

            <form onSubmit={handleCreateVehicle} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Brand <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={newBrand}
                    onChange={(e) => setNewBrand(e.target.value)}
                    className="w-full bg-white border border-[#E1DED7] rounded-xl px-3 py-2 text-xs text-[#111111]"
                  >
                    <option value="Mercedes-Benz">Mercedes-Benz</option>
                    <option value="Lexus">Lexus</option>
                    <option value="Range Rover">Range Rover</option>
                    <option value="Toyota">Toyota</option>
                    <option value="Porsche">Porsche</option>
                    <option value="BMW">BMW</option>
                    <option value="Audi">Audi</option>
                    <option value="Rolls-Royce">Rolls-Royce</option>
                    <option value="Bentley">Bentley</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Model <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. S 580 4MATIC"
                    value={newModel}
                    onChange={(e) => setNewModel(e.target.value)}
                    className="w-full bg-white border border-[#E1DED7] rounded-xl px-3 py-2 text-xs text-[#111111]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Year <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    value={newYear}
                    onChange={(e) => setNewYear(e.target.value)}
                    className="w-full bg-white border border-[#E1DED7] rounded-xl px-3 py-2 text-xs text-[#111111]"
                  />
                </div>

                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Price (₦) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 140000000"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    className="w-full bg-white border border-[#E1DED7] rounded-xl px-3 py-2 text-xs text-[#111111]"
                  />
                </div>

                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Mileage (km)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 21000"
                    value={newMileage}
                    onChange={(e) => setNewMileage(e.target.value)}
                    className="w-full bg-white border border-[#E1DED7] rounded-xl px-3 py-2 text-xs text-[#111111]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Body Type
                  </label>
                  <select
                    value={newBodyType}
                    onChange={(e) => setNewBodyType(e.target.value)}
                    className="w-full bg-white border border-[#E1DED7] rounded-xl px-3 py-2 text-xs text-[#111111]"
                  >
                    <option value="SUV">SUV</option>
                    <option value="Sedan">Sedan</option>
                    <option value="Coupe">Coupe</option>
                    <option value="Sports car">Sports car</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Condition
                  </label>
                  <select
                    value={newCondition}
                    onChange={(e) => setNewCondition(e.target.value)}
                    className="w-full bg-white border border-[#E1DED7] rounded-xl px-3 py-2 text-xs text-[#111111]"
                  >
                    <option value="Foreign used">Foreign used</option>
                    <option value="Brand new">Brand new</option>
                    <option value="Locally used">Locally used</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Engine
                  </label>
                  <input
                    type="text"
                    value={newEngine}
                    onChange={(e) => setNewEngine(e.target.value)}
                    className="w-full bg-white border border-[#E1DED7] rounded-xl px-3 py-2 text-xs text-[#111111]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Exterior Colour
                  </label>
                  <input
                    type="text"
                    value={newExtColor}
                    onChange={(e) => setNewExtColor(e.target.value)}
                    className="w-full bg-white border border-[#E1DED7] rounded-xl px-3 py-2 text-xs text-[#111111]"
                  />
                </div>

                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Main Photo URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://images.pexels.com/..."
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    className="w-full bg-white border border-[#E1DED7] rounded-xl px-3 py-2 text-xs text-[#111111]"
                  />
                </div>
                <div>
                  <label className="block text-[#444444] font-medium mb-1">
                    Upload Multiple Vehicle Photos
                  </label>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    onChange={(e) => setNewImageFiles(Array.from(e.target.files || []))}
                    className="w-full bg-white border border-[#E1DED7] rounded-xl px-3 py-2 text-xs text-[#111111]"
                  />
                  <p className="mt-1 text-[10px] text-[#777]">{newImageFiles.length} image(s) selected · JPG, PNG or WebP · max 10 MB each</p>
                </div>
              </div>

              <div>
                <label className="block text-[#444444] font-medium mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  placeholder="Vehicle history, equipment options, and provenance..."
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full bg-white border border-[#E1DED7] rounded-xl px-3 py-2 text-xs text-[#111111]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E1DED7]">
                <button
                  type="button"
                  onClick={() => setShowAddCarModal(false)}
                  className="px-5 py-2.5 rounded-full text-xs font-semibold text-[#555555] hover:bg-gray-100"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={creatingCar}
                  className="bg-[#111111] hover:bg-[#202020] text-white px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider disabled:bg-gray-400"
                >
                  {creatingCar ? "Creating..." : "Save Vehicle"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
