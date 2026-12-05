export const DEALERSHIP = {
  name: "Vintage Luxury Motors",
  tagline: "Exceptional cars. A better way to buy.",
  subtagline: "Good cars. Honest dealing.",
  phone: "+234 802 000 8567",
  phoneFormatted: "+234 (0) 802 000 8567",
  whatsappNumber: "2348020008567",
  email: "concierge@vintageluxurymotors.ng",
  salesEmail: "sales@vintageluxurymotors.ng",
  address: "Plot 14B, Victoria Island Expressway, Victoria Island, Lagos, Nigeria",
  openingHours: "Mon – Sat: 9:00am – 6:00pm",
  openingHoursSunday: "Sunday: By private appointment only",
  announcement: [
    "Nationwide delivery on every car",
    "Every car inspected before listing",
    "Pay in instalments available",
    "Customs duty 100% verified"
  ],
  stats: {
    carsInspected: "1,200+",
    deliveredNationwide: "850+",
    inspectionPoints: "160-Point",
    clientSatisfaction: "99.4%"
  }
};

export const BRANDS = [
  { name: "Mercedes-Benz", slug: "mercedes-benz", count: 4 },
  { name: "Lexus", slug: "lexus", count: 3 },
  { name: "Range Rover", slug: "range-rover", count: 2 },
  { name: "Toyota", slug: "toyota", count: 2 },
  { name: "Porsche", slug: "porsche", count: 2 },
  { name: "BMW", slug: "bmw", count: 2 },
  { name: "Audi", slug: "audi", count: 1 },
  { name: "Rolls-Royce", slug: "rolls-royce", count: 1 },
  { name: "Bentley", slug: "bentley", count: 1 }
];

export const CATEGORIES = [
  { name: "All Inventory", slug: "all" },
  { name: "Luxury SUVs", slug: "suv" },
  { name: "Coupes & Gran Coupes", slug: "coupe" },
  { name: "Executive Sedans", slug: "sedan" },
  { name: "Sports & Performance", slug: "sports" }
];

export function formatNaira(amount: number | string | null | undefined): string {
  if (amount === null || amount === undefined) return "₦0";
  const num = typeof amount === "string" ? parseFloat(amount) : amount;
  if (isNaN(num)) return "₦0";
  return `₦${num.toLocaleString("en-NG")}`;
}

export function formatMileage(km: number | string | null | undefined): string {
  if (!km) return "0 km";
  const num = typeof km === "string" ? parseInt(km, 10) : km;
  return `${num.toLocaleString("en-US")} km`;
}

export function getWhatsAppVehicleEnquiryUrl(vehicleTitle: string, vehiclePrice: number, refUrl?: string): string {
  const text = encodeURIComponent(
    `Hello Vintage Luxury Motors! I am interested in inspecting the ${vehicleTitle} (${formatNaira(vehiclePrice)}). Please provide more details on availability, inspection sheet, and viewing schedule.`
  );
  return `https://wa.me/${DEALERSHIP.whatsappNumber}?text=${text}`;
}

export function getWhatsAppGeneralUrl(message?: string): string {
  const defaultText = encodeURIComponent(
    message || "Hello Vintage Luxury Motors! I'd like to make an enquiry regarding your available vehicles and viewing appointments."
  );
  return `https://wa.me/${DEALERSHIP.whatsappNumber}?text=${defaultText}`;
}
