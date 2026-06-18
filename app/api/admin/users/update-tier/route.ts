import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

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

  const { userId, tier, status } = await request.json();

  if (!userId || !tier || !status) {
    return NextResponse.json({ error: "userId, tier, status wajib diisi" }, { status: 400 });
  }

  const updates: Record<string, unknown> = { tier, status };

  // Jika mengaktifkan akses dan belum ada expires_at, set 31 hari dari sekarang
  if (status === "active") {
    const now = new Date();
    updates.activated_at = now.toISOString();
    updates.expires_at = new Date(now.getTime() + 31 * 24 * 60 * 60 * 1000).toISOString();
    updates.last_renewed_at = now.toISOString();
  }

  const adminClient = createAdminClient();
  const { error } = await adminClient
    .from("profiles")
    .update(updates)
    .eq("user_id", userId);

  if (error) {
    console.error(error);
    return NextResponse.json({ error: "Gagal update user" }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
