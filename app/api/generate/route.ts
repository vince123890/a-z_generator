import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { generateProductPlan } from "@/lib/gemini";
import { getUserGeminiApiKey } from "@/lib/get-user-api-key";
import { TIER_QUOTA, isExpired } from "@/lib/billing";

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { idea } = await request.json();

  if (!idea || typeof idea !== "string") {
    return NextResponse.json({ error: "idea is required" }, { status: 400 });
  }

  // --- Access guard ---
  const { data: profile } = await supabase
    .from("profiles")
    .select("tier, status, expires_at, usage_count_this_month, activated_at")
    .eq("user_id", user.id)
    .single();

  if (!profile || profile.status !== "active") {
    return NextResponse.json(
      { error: "Akses belum aktif. Pilih paket di halaman Pricing untuk mulai generate strategi.", paywall: true },
      { status: 403 }
    );
  }

  if (isExpired(profile.expires_at)) {
    return NextResponse.json(
      { error: "Akses kamu sudah berakhir. Lakukan renewal di halaman Pricing.", paywall: true },
      { status: 403 }
    );
  }

  const tier = profile.tier as keyof typeof TIER_QUOTA;
  const quota = TIER_QUOTA[tier];
  if (quota !== null && (profile.usage_count_this_month ?? 0) >= quota) {
    return NextResponse.json(
      { error: `Kuota ${quota} produk/bulan untuk tier ${tier} sudah habis. Upgrade paket untuk generate lebih banyak.`, paywall: true },
      { status: 403 }
    );
  }
  // --- End access guard ---

  const apiKey = await getUserGeminiApiKey(supabase, user.id);
  if (!apiKey) {
    return NextResponse.json(
      { error: "Belum ada API key Gemini. Tambahkan dulu di halaman Settings." },
      { status: 400 }
    );
  }

  try {
    const result = await generateProductPlan(apiKey, idea);

    const { data, error } = await supabase
      .from("products")
      .insert({
        user_id: user.id,
        title: result.title,
        input_idea: idea,
        result,
      })
      .select("id")
      .single();

    if (error) {
      console.error(error);
      return NextResponse.json({ error: "Gagal menyimpan hasil" }, { status: 500 });
    }

    // Catat usage
    await Promise.all([
      supabase.from("usage_log").insert({
        user_id: user.id,
        tier_at_time: tier,
        product_idea_title: result.title,
      }),
      supabase
        .from("profiles")
        .update({ usage_count_this_month: (profile.usage_count_this_month ?? 0) + 1 })
        .eq("user_id", user.id),
    ]);

    return NextResponse.json({ id: data.id, result });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Gagal generate strategi produk" }, { status: 500 });
  }
}
