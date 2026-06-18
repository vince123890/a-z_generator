import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { generateCouncilAnalysis, CoreProfile, ProductResult } from "@/lib/gemini";
import { getUserGeminiApiKey } from "@/lib/get-user-api-key";

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { productId } = await request.json();

  if (!productId || typeof productId !== "string") {
    return NextResponse.json({ error: "productId is required" }, { status: 400 });
  }

  const apiKey = await getUserGeminiApiKey(supabase, user.id);
  if (!apiKey) {
    return NextResponse.json(
      { error: "Belum ada API key Gemini. Tambahkan dulu di halaman Settings." },
      { status: 400 }
    );
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("core_profile")
    .eq("user_id", user.id)
    .single();

  if (!profile?.core_profile) {
    return NextResponse.json(
      { error: "Belum ada Core Profile. Isi dulu di halaman Council." },
      { status: 400 }
    );
  }

  const { data: product } = await supabase
    .from("products")
    .select("result")
    .eq("id", productId)
    .single();

  if (!product) {
    return NextResponse.json({ error: "Produk tidak ditemukan" }, { status: 404 });
  }

  try {
    const analysis = await generateCouncilAnalysis(
      apiKey,
      profile.core_profile as CoreProfile,
      product.result as ProductResult
    );

    const { error } = await supabase
      .from("products")
      .update({ council_analysis: analysis })
      .eq("id", productId);

    if (error) {
      console.error(error);
      return NextResponse.json({ error: "Gagal menyimpan hasil" }, { status: 500 });
    }

    return NextResponse.json({ analysis });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Gagal generate analisis" }, { status: 500 });
  }
}
