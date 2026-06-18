import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { TIER_PRICES, generateUniqueCode } from "@/lib/billing";

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { tier } = await request.json();

  if (!tier || !["starter", "pro", "business"].includes(tier)) {
    return NextResponse.json({ error: "Tier tidak valid" }, { status: 400 });
  }

  const amount = TIER_PRICES[tier as keyof typeof TIER_PRICES];
  const uniqueCode = generateUniqueCode();

  const { data, error } = await supabase
    .from("payment_orders")
    .insert({
      user_id: user.id,
      tier,
      amount,
      unique_code: uniqueCode,
      status: "pending",
    })
    .select("id")
    .single();

  if (error) {
    console.error(error);
    return NextResponse.json({ error: "Gagal membuat order" }, { status: 500 });
  }

  return NextResponse.json({ orderId: data.id, uniqueCode, amount, tier });
}
