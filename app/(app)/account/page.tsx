import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { TIER_LABELS, formatRupiah, isNearExpiry } from "@/lib/billing";

export default async function AccountPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const [{ data: profile }, { data: orders }, { data: usage }] = await Promise.all([
    supabase
      .from("profiles")
      .select("tier, status, expires_at, activated_at, last_renewed_at, usage_count_this_month, beta_user")
      .eq("user_id", user.id)
      .single(),
    supabase
      .from("payment_orders")
      .select("id, tier, amount, unique_code, status, created_at, verified_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(10),
    supabase
      .from("usage_log")
      .select("id, product_idea_title, generated_at, tier_at_time")
      .eq("user_id", user.id)
      .order("generated_at", { ascending: false })
      .limit(20),
  ]);

  const tierLabel = profile?.tier ? TIER_LABELS[profile.tier as keyof typeof TIER_LABELS] : "Belum Ada Paket";
  const nearExpiry = isNearExpiry(profile?.expires_at ?? null);

  const statusConfig: Record<string, { label: string; color: string }> = {
    pending: { label: "Belum Aktif", color: "text-gray-500" },
    active: { label: "Aktif", color: "text-green-600" },
    close_access: { label: "Close Access", color: "text-amber-600" },
    dormant: { label: "Dormant", color: "text-gray-400" },
  };

  const orderStatusConfig: Record<string, { label: string; color: string }> = {
    pending: { label: "Menunggu Verifikasi", color: "bg-amber-100 text-amber-700" },
    verified: { label: "Terverifikasi", color: "bg-green-100 text-green-700" },
    rejected: { label: "Ditolak", color: "bg-red-100 text-red-700" },
    expired: { label: "Kadaluarsa", color: "bg-gray-100 text-gray-500" },
  };

  const currentStatus = profile?.status ?? "pending";
  const statusInfo = statusConfig[currentStatus] ?? statusConfig.pending;

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-xl font-semibold mb-6">Akun & Langganan</h1>

      {/* Near expiry warning */}
      {nearExpiry && profile?.expires_at && (
        <div className="mb-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 flex items-center justify-between gap-4">
          <p className="text-sm text-amber-800">
            Akses berakhir <strong>{new Date(profile.expires_at).toLocaleDateString("id-ID", { day: "numeric", month: "long" })}</strong>.
          </p>
          <Link href="/pricing" className="flex-shrink-0 rounded-md bg-amber-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-amber-700">
            Renewal
          </Link>
        </div>
      )}

      {/* Billing status card */}
      <div className="rounded-lg border border-gray-200 p-5 mb-6">
        <h2 className="font-semibold text-sm text-gray-500 mb-3">Status Langganan</h2>
        <div className="space-y-2.5">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Email</span>
            <span className="font-medium">{user.email}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Paket</span>
            <span className="font-medium">{tierLabel}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Status</span>
            <span className={`font-medium ${statusInfo.color}`}>{statusInfo.label}</span>
          </div>
          {profile?.activated_at && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Aktif sejak</span>
              <span>{new Date(profile.activated_at).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</span>
            </div>
          )}
          {profile?.expires_at && (
            <div className="flex justify-between text-sm border-t border-gray-100 pt-2.5">
              <span className="text-gray-500">Close access</span>
              <span className={new Date(profile.expires_at) < new Date() ? "text-red-500 font-medium" : "font-medium"}>
                {new Date(profile.expires_at).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
              </span>
            </div>
          )}
          {profile?.usage_count_this_month !== undefined && profile?.tier !== "business" && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Produk dibuat bulan ini</span>
              <span>{profile.usage_count_this_month}</span>
            </div>
          )}
          {profile?.beta_user && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Akun</span>
              <span className="rounded-full bg-blue-100 text-blue-700 px-2 py-0.5 text-xs font-medium">Beta User</span>
            </div>
          )}
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100">
          {currentStatus === "active" ? (
            <Link href="/pricing" className="text-sm font-medium hover:underline">
              Upgrade atau Renewal Paket →
            </Link>
          ) : (
            <Link
              href="/pricing"
              className="inline-block rounded-md bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
            >
              Pilih Paket
            </Link>
          )}
        </div>
      </div>

      {/* Riwayat order */}
      <div className="mb-6">
        <h2 className="font-semibold text-sm mb-3">Riwayat Pembayaran</h2>
        {(!orders || orders.length === 0) ? (
          <p className="text-sm text-gray-400 py-4 text-center border border-dashed border-gray-200 rounded-lg">
            Belum ada riwayat pembayaran.
          </p>
        ) : (
          <div className="rounded-lg border border-gray-200 divide-y divide-gray-100">
            {orders.map((order) => {
              const os = orderStatusConfig[order.status] ?? orderStatusConfig.pending;
              return (
                <div key={order.id} className="flex items-center justify-between px-4 py-3 gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${os.color}`}>
                        {os.label}
                      </span>
                      <span className="font-mono text-xs text-gray-400">{order.unique_code}</span>
                    </div>
                    <p className="text-sm">
                      {TIER_LABELS[order.tier as keyof typeof TIER_LABELS]} — {formatRupiah(order.amount)}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {new Date(order.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
                    </p>
                  </div>
                  {order.status === "pending" && (
                    <Link
                      href={`/payment/${order.id}`}
                      className="flex-shrink-0 text-xs font-medium text-blue-600 hover:underline"
                    >
                      Upload Bukti →
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Riwayat penggunaan */}
      <div>
        <h2 className="font-semibold text-sm mb-3">Riwayat Generate Strategi</h2>
        {(!usage || usage.length === 0) ? (
          <p className="text-sm text-gray-400 py-4 text-center border border-dashed border-gray-200 rounded-lg">
            Belum ada produk yang di-generate.
          </p>
        ) : (
          <div className="rounded-lg border border-gray-200 divide-y divide-gray-100">
            {usage.map((item) => (
              <div key={item.id} className="flex items-center justify-between px-4 py-3 gap-4">
                <div>
                  <p className="text-sm font-medium">{item.product_idea_title || "(tanpa judul)"}</p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {new Date(item.generated_at).toLocaleString("id-ID", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}
                  </p>
                </div>
                <span className="text-xs text-gray-400 flex-shrink-0 capitalize">{item.tier_at_time}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
