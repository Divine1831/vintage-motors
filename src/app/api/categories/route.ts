import { ensureSupabaseConfigured, jsonError, jsonOk, requireAdmin, sanitizeText } from "@/lib/api/http";
import { getSupabaseAdminClient } from "@/lib/supabase/server";
import { getCurrentAdmin } from "@/lib/supabase/auth";
export const dynamic = "force-dynamic";
const slugify=(s:string)=>s.toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");
export async function GET(){
 const guard=ensureSupabaseConfigured(); if(guard)return guard;
 try{const {data,error}=await getSupabaseAdminClient().from("categories").select("*").order("display_order").order("name"); if(error)throw error; return jsonOk({categories:data??[]});}
 catch(e){console.error("GET categories",e);return jsonError("Unable to load categories. Apply the latest catalogue migration.",500);}
}
export async function POST(req:Request){
 const guard=await requireAdmin();if(!guard.ok)return guard.response;
 try{const b=await req.json();const name=sanitizeText(b.name,80);if(!name)return jsonError("Category name is required.",400);
 const {data,error}=await getSupabaseAdminClient().from("categories").insert({name,slug:slugify(sanitizeText(b.slug,100)||name),description:sanitizeText(b.description,1000),image_url:sanitizeText(b.image_url,1000)||null,is_active:b.is_active!==false,display_order:Number(b.display_order)||0}).select("*").single();
 if(error)return jsonError("Could not create category. Check for duplicate names or slugs.",400);return jsonOk({category:data},201);
 }catch(e){console.error("POST categories",e);return jsonError("Could not create category.",500);}
}
export async function PATCH(req:Request){
 const guard=await requireAdmin();if(!guard.ok)return guard.response;
 try{const b=await req.json();const id=Number(b.id);if(!Number.isInteger(id)||id<=0)return jsonError("Valid category ID required.",400);
 const patch:Record<string,unknown>={};for(const k of ["name","description","image_url"])if(b[k]!==undefined)patch[k]=sanitizeText(b[k],1000);
 if(b.slug!==undefined)patch.slug=slugify(sanitizeText(b.slug,100));if(b.is_active!==undefined)patch.is_active=Boolean(b.is_active);if(b.display_order!==undefined)patch.display_order=Number(b.display_order)||0;
 const {data,error}=await getSupabaseAdminClient().from("categories").update(patch).eq("id",id).select("*").single();if(error)return jsonError("Could not update category.",400);return jsonOk({category:data});
 }catch(e){console.error("PATCH categories",e);return jsonError("Could not update category.",500);}
}
export async function DELETE(req:Request){
 const guard=await requireAdmin();if(!guard.ok)return guard.response;const id=Number(new URL(req.url).searchParams.get("id"));if(!Number.isInteger(id)||id<=0)return jsonError("Valid category ID required.",400);
 const supabase=getSupabaseAdminClient();const {data:category}=await supabase.from("categories").select("name").eq("id",id).maybeSingle();if(!category)return jsonError("Category not found.",404);
 const {count}=await supabase.from("vehicles").select("id",{count:"exact",head:true}).ilike("category",category.name);if((count??0)>0)return jsonError("This category is assigned to existing vehicles. Deactivate it instead of deleting it.",409);
 const {error}=await supabase.from("categories").delete().eq("id",id);if(error)return jsonError("Could not delete category.",409);return jsonOk({deleted:true});
}
