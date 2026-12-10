import Link from "next/link";
import { ArrowRight, Shapes } from "lucide-react";
import { getSupabaseAdminClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Vehicle Categories | Vintage Luxury Motors",
  description: "Explore luxury vehicles by category at Vintage Luxury Motors."
};

export default async function CategoriesPage() {
  let categories: Array<{ id: number; name: string; slug: string; description: string; image_url: string | null }> = [];
  try {
    const supabase = getSupabaseAdminClient();
    const { data, error } = await supabase
      .from("categories")
      .select("id,name,slug,description,image_url")
      .eq("is_active", true)
      .order("display_order")
      .order("name");
    if (error) throw error;
    categories = data ?? [];
  } catch (error) {
    console.error("Could not load vehicle categories:", error);
  }

  return (
    <main className="min-h-screen bg-[#F7F6F2] py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.2em] text-[#B39463]">
            <Shapes size={15} /> Browse the collection
          </div>
          <h1 className="text-3xl font-extrabold text-[#111] sm:text-5xl">Explore by category</h1>
          <p className="mt-3 text-sm text-[#666]">Find the right vehicle by exploring our showroom categories.</p>
        </div>
        {categories.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <article key={category.id} className="rounded-3xl border border-[#E1DED7] bg-white p-7 shadow-sm transition-shadow hover:shadow-md">
                <p className="text-[11px] font-bold uppercase tracking-[.18em] text-[#B39463]">Vintage Luxury Motors</p>
                <h2 className="mt-3 text-2xl font-bold text-[#111]">{category.name}</h2>
                <p className="mt-2 min-h-10 text-sm leading-relaxed text-[#666]">{category.description || `Explore available ${category.name.toLowerCase()} in our showroom.`}</p>
                <Link href={`/categories/${category.slug}`} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#111] hover:text-[#B39463]">
                  View category <ArrowRight size={16} />
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-[#E1DED7] bg-white p-10 text-center">
            <h2 className="text-xl font-bold text-[#111]">Categories are being prepared</h2>
            <p className="mt-2 text-sm text-[#666]">Apply the catalogue migration in Supabase to load the category directory.</p>
          </div>
        )}
      </div>
    </main>
  );
}
