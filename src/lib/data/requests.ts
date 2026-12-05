import { getSupabaseAdminClient } from "@/lib/supabase/server";
import type {
  CarFindRequestRow,
  GeneralEnquiryRow,
  SellCarSubmissionRow,
  ViewingRequestRow
} from "@/lib/supabase/types";

/* ------------------------------------------------------------------ */
/* Viewing requests                                                    */
/* ------------------------------------------------------------------ */

export async function listViewingRequests(): Promise<ViewingRequestRow[]> {
  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase
    .from("viewing_requests")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return data ?? [];
}

export interface CreateViewingInput {
  vehicleId?: number | null;
  vehicleTitle?: string | null;
  fullName: string;
  phone: string;
  email?: string | null;
  preferredDate: string;
  preferredTime: string;
  message?: string | null;
}

export async function createViewingRequest(
  input: CreateViewingInput
): Promise<ViewingRequestRow> {
  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase
    .from("viewing_requests")
    .insert({
      vehicle_id: input.vehicleId ?? null,
      vehicle_title: input.vehicleTitle ?? "General Showroom Viewing",
      full_name: input.fullName,
      phone: input.phone,
      email: input.email ?? null,
      preferred_date: input.preferredDate,
      preferred_time: input.preferredTime,
      message: input.message ?? null,
      status: "Pending"
    })
    .select("*")
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function updateViewingRequest(
  id: number,
  patch: { status?: string; adminNotes?: string }
): Promise<ViewingRequestRow | null> {
  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase
    .from("viewing_requests")
    .update({
      status: patch.status,
      admin_notes: patch.adminNotes
    })
    .eq("id", id)
    .select("*")
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data;
}

/* ------------------------------------------------------------------ */
/* Sell your car submissions                                           */
/* ------------------------------------------------------------------ */

export async function listSellSubmissions(): Promise<SellCarSubmissionRow[]> {
  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase
    .from("sell_car_submissions")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return data ?? [];
}

export interface CreateSellSubmissionInput {
  fullName: string;
  phone: string;
  email?: string | null;
  brand: string;
  model: string;
  year: number;
  mileage?: number;
  transmission?: string;
  fuelType?: string;
  condition?: string;
  expectedPrice: number;
  description?: string | null;
  photoUrls?: string[];
}

export async function createSellSubmission(
  input: CreateSellSubmissionInput
): Promise<SellCarSubmissionRow> {
  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase
    .from("sell_car_submissions")
    .insert({
      full_name: input.fullName,
      phone: input.phone,
      email: input.email ?? null,
      brand: input.brand,
      model: input.model,
      year: input.year,
      mileage: input.mileage ?? 0,
      transmission: input.transmission ?? "Automatic",
      fuel_type: input.fuelType ?? "Petrol",
      condition: input.condition ?? "Foreign used",
      expected_price: input.expectedPrice,
      description: input.description ?? null,
      photo_urls: input.photoUrls ?? [],
      status: "Pending"
    })
    .select("*")
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function updateSellSubmission(
  id: number,
  patch: { status?: string; adminNotes?: string }
): Promise<SellCarSubmissionRow | null> {
  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase
    .from("sell_car_submissions")
    .update({
      status: patch.status,
      admin_notes: patch.adminNotes
    })
    .eq("id", id)
    .select("*")
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data;
}

/* ------------------------------------------------------------------ */
/* Bespoke car finder requests                                         */
/* ------------------------------------------------------------------ */

export async function listCarFindRequests(): Promise<CarFindRequestRow[]> {
  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase
    .from("car_find_requests")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return data ?? [];
}

export interface CreateCarFindInput {
  fullName: string;
  phone: string;
  email?: string | null;
  desiredBrand: string;
  desiredModel: string;
  yearPreference?: string | null;
  budget?: string | null;
  notes?: string | null;
}

export async function createCarFindRequest(
  input: CreateCarFindInput
): Promise<CarFindRequestRow> {
  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase
    .from("car_find_requests")
    .insert({
      full_name: input.fullName,
      phone: input.phone,
      email: input.email ?? null,
      desired_brand: input.desiredBrand,
      desired_model: input.desiredModel,
      year_preference: input.yearPreference ?? null,
      budget: input.budget ?? null,
      notes: input.notes ?? null,
      status: "New"
    })
    .select("*")
    .single();

  if (error) throw new Error(error.message);
  return data;
}

/* ------------------------------------------------------------------ */
/* General enquiries                                                   */
/* ------------------------------------------------------------------ */

export async function listEnquiries(): Promise<GeneralEnquiryRow[]> {
  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase
    .from("general_enquiries")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return data ?? [];
}

export interface CreateEnquiryInput {
  vehicleId?: number | null;
  vehicleTitle?: string | null;
  fullName: string;
  phone: string;
  email?: string | null;
  subject?: string;
  message: string;
}

export async function createEnquiry(input: CreateEnquiryInput): Promise<GeneralEnquiryRow> {
  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase
    .from("general_enquiries")
    .insert({
      vehicle_id: input.vehicleId ?? null,
      vehicle_title: input.vehicleTitle ?? null,
      full_name: input.fullName,
      phone: input.phone,
      email: input.email ?? null,
      subject: input.subject?.trim() || "General Showroom Enquiry",
      message: input.message,
      status: "New"
    })
    .select("*")
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function updateEnquiryStatus(
  id: number,
  status: string
): Promise<GeneralEnquiryRow | null> {
  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase
    .from("general_enquiries")
    .update({ status })
    .eq("id", id)
    .select("*")
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data;
}

/* ------------------------------------------------------------------ */
/* Dashboard statistics (real counts, never fabricated)                */
/* ------------------------------------------------------------------ */

export interface DashboardStats {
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

async function countOf(
  table: "vehicles" | "viewing_requests" | "sell_car_submissions" | "car_find_requests" | "general_enquiries",
  filters: Record<string, string> = {}
): Promise<number> {
  const supabase = getSupabaseAdminClient();
  let query = supabase.from(table).select("id", { count: "exact", head: true });
  for (const [column, value] of Object.entries(filters)) {
    query = query.eq(column, value);
  }
  const { count, error } = await query;
  if (error) throw new Error(error.message);
  return count ?? 0;
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const [
    totalVehicles,
    inStock,
    reserved,
    sold,
    totalViewings,
    pendingViewings,
    sellSubmissions,
    carFindRequests,
    enquiries
  ] = await Promise.all([
    countOf("vehicles"),
    countOf("vehicles", { availability: "In stock" }),
    countOf("vehicles", { availability: "Reserved" }),
    countOf("vehicles", { availability: "Sold" }),
    countOf("viewing_requests"),
    countOf("viewing_requests", { status: "Pending" }),
    countOf("sell_car_submissions"),
    countOf("car_find_requests"),
    countOf("general_enquiries")
  ]);

  return {
    totalVehicles,
    inStock,
    reserved,
    sold,
    totalViewings,
    pendingViewings,
    sellSubmissions,
    carFindRequests,
    enquiries
  };
}
