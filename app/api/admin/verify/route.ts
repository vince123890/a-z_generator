import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendEmail, emailAksesAktif } from "@/lib/mailer";
import { TIER_LABELS } from "@/lib/billing";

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

  const { orderId, userId, tier, adminNotes } = await request.json();

  if (!orderId || !userId || !tier) {
    return NextResponse.json({ error: "orderId, userId, tier wajib diisi" }, { status: 400 });
  }

  const now = new Date();
  const expiresAt = new Date(now.getTime() + 31 * 24 * 60 * 60 * 1000).toISOString();

  const adminClient = createAdminClient();

  const [orderUpdate, profileUpdate] = await Promise.all([
    adminClient
      .from("payment_orders")
      .update({
        status: "verified",
        verified_at: now.toISOString(),
        ...(adminNotes ? { admin_notes: adminNotes } : {}),
      })
      .eq("id", orderId),
    adminClient
      .from("profiles")
      .update({
        tier,
        status: "active",
        activated_at: now.toISOString(),
        expires_at: expiresAt,
        last_renewed_at: now.toISOString(),
        usage_count_this_month: 0,
      })
      .eq("user_id", userId),
  ]);

  if (orderUpdate.error || profileUpdate.error) {
    console.error(orderUpdate.error, profileUpdate.error);
    return NextResponse.json({ error: "Gagal mengaktifkan akses" }, { status: 500 });
  }

  // Kirim email notifikasi ke user
  try {
    const { data: userData } = await adminClient.auth.admin.getUserById(userId);
    const userEmail = userData?.user?.email;

    if (userEmail) {
      const tierLabel = TIER_LABELS[tier as keyof typeof TIER_LABELS] ?? tier;
      await sendEmail(emailAksesAktif({ email: userEmail, tierLabel, expiresAt }));
    }
  } catch (emailErr) {
    // Email gagal tidak menghentikan proses verifikasi
    console.error("Gagal kirim email notifikasi:", emailErr);
  }

  return NextResponse.json({ success: true, expiresAt });
}
