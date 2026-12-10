/** Row shapes mirroring the Supabase SQL schema (snake_case columns). */
export type VehicleRow = {
  id: number;
  slug: string;
  title: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  negotiable: boolean | null;
  duty_cleared: boolean | null;
  monthly_payment: number | null;
  mileage: number;
  condition: string;
  availability: string;
  body_type: string;
  transmission: string;
  fuel_type: string;
  engine: string;
  exterior_color: string;
  interior_color: string;
  seats: number | null;
  drive_type: string | null;
  vin: string | null;
  description: string;
  features: string[] | null;
  images: string[] | null;
  cabin_images: { label: string; url: string }[] | null;
  is_featured: boolean | null;
  is_new_arrival: boolean | null;
  is_published: boolean;
  is_archived: boolean;
  category: string;
  created_at: string | null;
  updated_at: string | null;
};

export type ViewingRequestRow = {
  id: number;
  vehicle_id: number | null;
  vehicle_title: string | null;
  full_name: string;
  phone: string;
  email: string | null;
  preferred_date: string;
  preferred_time: string;
  message: string | null;
  status: string;
  admin_notes: string | null;
  created_at: string | null;
};

export type SellCarSubmissionRow = {
  id: number;
  full_name: string;
  phone: string;
  email: string | null;
  brand: string;
  model: string;
  year: number;
  mileage: number;
  transmission: string;
  fuel_type: string;
  condition: string;
  expected_price: number;
  description: string | null;
  photo_urls: string[] | null;
  status: string;
  admin_notes: string | null;
  created_at: string | null;
};

export type CarFindRequestRow = {
  id: number;
  full_name: string;
  phone: string;
  email: string | null;
  desired_brand: string;
  desired_model: string;
  year_preference: string | null;
  budget: string | null;
  notes: string | null;
  status: string;
  created_at: string | null;
};

export type GeneralEnquiryRow = {
  id: number;
  vehicle_id: number | null;
  vehicle_title: string | null;
  full_name: string;
  phone: string;
  email: string | null;
  subject: string;
  message: string;
  status: string;
  created_at: string | null;
};

export type AdminUserRow = {
  id: string;
  email: string;
  role: string;
  created_at: string | null;
};


export type BrandRow = {
  id: number; name: string; slug: string; origin: string | null; description: string;
  logo_url: string | null; banner_url: string | null; is_active: boolean;
  display_order: number; created_at: string | null; updated_at: string | null;
};
export type CategoryRow = {
  id: number; name: string; slug: string; description: string; image_url: string | null;
  is_active: boolean; display_order: number; created_at: string | null; updated_at: string | null;
};
export type VehicleImageRow = {
  id: number; vehicle_id: number; storage_path: string; image_url: string;
  alt_text: string; caption: string; image_category: string; is_cover: boolean;
  display_order: number; created_at: string | null;
};

type TableDefinition<Row extends Record<string, unknown>> = {
  Row: Row;
  Insert: Partial<Row>;
  Update: Partial<Row>;
  Relationships: [];
};

export type Database = {
  public: {
    Tables: {
      vehicles: TableDefinition<VehicleRow>;
      viewing_requests: TableDefinition<ViewingRequestRow>;
      sell_car_submissions: TableDefinition<SellCarSubmissionRow>;
      car_find_requests: TableDefinition<CarFindRequestRow>;
      general_enquiries: TableDefinition<GeneralEnquiryRow>;
      admin_users: TableDefinition<AdminUserRow>;
      brands: TableDefinition<BrandRow>;
      categories: TableDefinition<CategoryRow>;
      vehicle_images: TableDefinition<VehicleImageRow>;
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
  };
};
