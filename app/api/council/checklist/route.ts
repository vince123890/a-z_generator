import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { productId, itemKey, checked } = await request.json();

  if (!productId || typeof productId !== "string" || !itemKey || typeof itemKey !== "string" || typeof checked !== "boolean") {
    return NextResponse.json({ error: "productId, itemKey, dan checked diperlukan" }, { status: 400 });
  }

  const { data: product } = await supabase
    .from("products")
    .select("checklist_progress")
    .eq("id", productId)
    .single();

  if (!product) {
    return NextResponse.json({ error: "Produk tidak ditemukan" }, { status: 404 });
  }

  const progress = { ...(product.checklist_progress as Record<string, boolean> | null), [itemKey]: checked };

  const { error } = await supabase
    .from("products")
    .update({ checklist_progress: progress })
    .eq("id", productId);

  if (error) {
    console.error(error);
    return NextResponse.json({ error: "Gagal menyimpan progress" }, { status: 500 });
  }

  return NextResponse.json({ checklistProgress: progress });
}
