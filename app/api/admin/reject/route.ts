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

  const { orderId, adminNotes } = await request.json();

  if (!orderId) {
    return NextResponse.json({ error: "orderId wajib diisi" }, { status: 400 });
  }

  const { error } = await supabase
    .from("payment_orders")
    .update({
      status: "rejected",
      rejected_at: new Date().toISOString(),
      ...(adminNotes ? { admin_notes: adminNotes } : {}),
    })
    .eq("id", orderId);

  if (error) {
    console.error(error);
    return NextResponse.json({ error: "Gagal menolak order" }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
