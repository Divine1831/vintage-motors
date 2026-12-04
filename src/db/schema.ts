import { pgTable, serial, text, integer, bigint, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";

export const vehicles = pgTable("vehicles", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  brand: text("brand").notNull(),
  model: text("model").notNull(),
  year: integer("year").notNull(),
  price: bigint("price", { mode: "number" }).notNull(),
  negotiable: boolean("negotiable").default(true),
  dutyCleared: boolean("duty_cleared").default(true),
  monthlyPayment: integer("monthly_payment"),
  mileage: integer("mileage").notNull(),
  condition: text("condition").notNull().default("Foreign used"), // Foreign used, Brand new, Locally used
  availability: text("availability").notNull().default("In stock"), // In stock, Reserved, Sold
  bodyType: text("body_type").notNull(), // SUV, Coupe, Sedan, Sports car, Crossover
  transmission: text("transmission").notNull().default("Automatic"),
  fuelType: text("fuel_type").notNull().default("Petrol"),
  engine: text("engine").notNull(),
  exteriorColor: text("exterior_color").notNull(),
  interiorColor: text("interior_color").notNull(),
  seats: integer("seats").default(5),
  driveType: text("drive_type").default("AWD"),
  vin: text("vin"),
  description: text("description").notNull(),
  features: jsonb("features").default([]).$type<string[]>(),
  images: jsonb("images").default([]).$type<string[]>(),
  cabinImages: jsonb("cabin_images").default([]).$type<{ label: string; url: string }[]>(),
  isFeatured: boolean("is_featured").default(false),
  isNewArrival: boolean("is_new_arrival").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const viewingRequests = pgTable("viewing_requests", {
  id: serial("id").primaryKey(),
  vehicleId: integer("vehicle_id").references(() => vehicles.id, { onDelete: "set null" }),
  vehicleTitle: text("vehicle_title"),
  fullName: text("full_name").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  preferredDate: text("preferred_date").notNull(),
  preferredTime: text("preferred_time").notNull(),
  message: text("message"),
  status: text("status").notNull().default("Pending"), // Pending, Confirmed, Completed, Cancelled
  adminNotes: text("admin_notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const sellCarSubmissions = pgTable("sell_car_submissions", {
  id: serial("id").primaryKey(),
  fullName: text("full_name").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  brand: text("brand").notNull(),
  model: text("model").notNull(),
  year: integer("year").notNull(),
  mileage: integer("mileage").notNull(),
  transmission: text("transmission").notNull(),
  fuelType: text("fuel_type").notNull(),
  condition: text("condition").notNull(),
  expectedPrice: bigint("expected_price", { mode: "number" }).notNull(),
  description: text("description"),
  photoUrls: jsonb("photo_urls").default([]).$type<string[]>(),
  status: text("status").notNull().default("Pending"), // Pending, In Review, Inspected, Purchased, Declined
  adminNotes: text("admin_notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const carFindRequests = pgTable("car_find_requests", {
  id: serial("id").primaryKey(),
  fullName: text("full_name").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  desiredBrand: text("desired_brand").notNull(),
  desiredModel: text("desired_model").notNull(),
  yearPreference: text("year_preference"),
  budget: text("budget"),
  notes: text("notes"),
  status: text("status").notNull().default("New"), // New, Contacted, Sourcing, Found, Closed
  createdAt: timestamp("created_at").defaultNow(),
});

export const generalEnquiries = pgTable("general_enquiries", {
  id: serial("id").primaryKey(),
  vehicleId: integer("vehicle_id").references(() => vehicles.id, { onDelete: "set null" }),
  vehicleTitle: text("vehicle_title"),
  fullName: text("full_name").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  subject: text("subject").notNull().default("General Showroom Enquiry"),
  message: text("message").notNull(),
  status: text("status").notNull().default("New"), // New, Replied, Resolved
  createdAt: timestamp("created_at").defaultNow(),
});
