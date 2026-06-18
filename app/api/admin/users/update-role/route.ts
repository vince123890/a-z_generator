import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

async function isAdmin(supabase: Awaited<ReturnType<typeof createClient>>, userId: string) {
  const { data } = await supabase
    .from("profiles")
    .select("role")
    .eq("user_id", userId)
    .single();
  return data?.role === "admin";
}

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user || !(await isAdmin(supabase, user.id))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { userId, role } = await request.json();

  if (!userId || !role || !["user", "admin"].includes(role)) {
    return NextResponse.json({ error: "userId dan role (user/admin) wajib diisi" }, { status: 400 });
  }

  // Tidak boleh demote diri sendiri
  if (userId === user.id && role === "user") {
    return NextResponse.json({ error: "Tidak bisa mengubah role diri sendiri" }, { status: 400 });
  }

  const { error } = await supabase
    .from("profiles")
    .update({ role })
    .eq("user_id", userId);

  if (error) {
    console.error(error);
    return NextResponse.json({ error: "Gagal update role" }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
