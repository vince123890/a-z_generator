import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { userId } = await request.json();

  if (userId !== user.id) {
    return NextResponse.json({ error: "Tidak valid" }, { status: 400 });
  }

  // Double-check: hanya boleh jika belum ada admin sama sekali
  const { count } = await supabase
    .from("profiles")
    .select("*", { count: "exact", head: true })
    .eq("role", "admin");

  if (count && count > 0) {
    return NextResponse.json({ error: "Sudah ada admin di sistem ini" }, { status: 403 });
  }

  // Upsert profile dengan role admin
  const { error } = await supabase
    .from("profiles")
    .upsert({ user_id: userId, role: "admin", updated_at: new Date().toISOString() });

  if (error) {
    console.error(error);
    return NextResponse.json({ error: "Gagal set role admin" }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
