import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { formatRupiah, TIER_LABELS } from "@/lib/billing";

export default async function AdminOverviewPage() {
  const supabase = await createClient();

  // Ambil semua data ringkasan secara parallel
  const [
    { count: totalUsers },
    { count: activeUsers },
    { count: pendingOrders },
    { data: recentOrders },
    { data: tierCounts },
  ] = await Promise.all([
    supabase.from("profiles").select("*", { count: "exact", head: true }),
    supabase.from("profiles").select("*", { count: "exact", head: true }).eq("status", "active"),
    supabase.from("payment_orders").select("*", { count: "exact", head: true }).eq("status", "pending"),
    supabase
      .from("payment_orders")
      .select("id, tier, amount, status, unique_code, created_at")
      .order("created_at", { ascending: false })
      .limit(5),
    supabase
      .from("profiles")
      .select("tier")
      .eq("status", "active"),
  ]);

  const tierBreakdown = (tierCounts ?? []).reduce<Record<string, number>>((acc, p) => {
    acc[p.tier] = (acc[p.tier] ?? 0) + 1;
    return acc;
  }, {});

  const statusColor: Record<string, string> = {
    pending: "bg-amber-100 text-amber-700",
    verified: "bg-green-100 text-green-700",
    rejected: "bg-red-100 text-red-700",
    expired: "bg-gray-100 text-gray-500",
  };

  const statusLabel: Record<string, string> = {
    pending: "Menunggu",
    verified: "Terverifikasi",
    rejected: "Ditolak",
    expired: "Kadaluarsa",
  };

  return (
    <div className="px-8 py-8">
      <h1 className="text-xl font-bold mb-6">Overview</h1>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <StatCard label="Total Users" value={totalUsers ?? 0} />
        <StatCard label="Akses Aktif" value={activeUsers ?? 0} accent />
        <StatCard
          label="Pembayaran Pending"
          value={pendingOrders ?? 0}
          accent={!!pendingOrders && pendingOrders > 0}
          accentColor="amber"
          href="/admin/orders"
        />
      </div>

      {/* Tier breakdown */}
      <div className="mb-8">
        <h2 className="font-semibold text-sm mb-3">Breakdown Tier Aktif</h2>
        <div className="grid grid-cols-3 gap-3">
          {(["starter", "pro", "business"] as const).map((t) => (
            <div key={t} className="rounded-lg border border-gray-200 p-3 text-center">
              <p className="text-2xl font-bold">{tierBreakdown[t] ?? 0}</p>
              <p className="text-xs text-gray-500 mt-0.5">{TIER_LABELS[t]}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent orders */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-sm">Order Terbaru</h2>
          <Link href="/admin/orders" className="text-xs text-gray-500 hover:underline">
            Lihat semua →
          </Link>
        </div>
        <div className="rounded-lg border border-gray-200 divide-y divide-gray-100">
          {(!recentOrders || recentOrders.length === 0) && (
            <p className="px-4 py-6 text-sm text-gray-400 text-center">Belum ada order</p>
          )}
          {recentOrders?.map((order) => (
            <div key={order.id} className="flex items-center justify-between px-4 py-3 gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusColor[order.status]}`}>
                    {statusLabel[order.status]}
                  </span>
                  <span className="font-mono text-xs text-gray-400">{order.unique_code}</span>
                </div>
                <p className="text-sm font-medium mt-0.5">
                  {TIER_LABELS[order.tier as keyof typeof TIER_LABELS]} — {formatRupiah(order.amount)}
                </p>
              </div>
              <p className="text-xs text-gray-400 flex-shrink-0">
                {new Date(order.created_at).toLocaleDateString("id-ID")}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  accent,
  accentColor = "green",
  href,
}: {
  label: string;
  value: number;
  accent?: boolean;
  accentColor?: "green" | "amber";
  href?: string;
}) {
  const colorMap = {
    green: "text-green-600",
    amber: "text-amber-600",
  };

  const card = (
    <div className={`rounded-lg border p-4 ${href ? "hover:border-gray-400 transition-colors" : ""} border-gray-200`}>
      <p className={`text-3xl font-bold ${accent ? colorMap[accentColor] : ""}`}>{value}</p>
      <p className="text-xs text-gray-500 mt-1">{label}</p>
    </div>
  );

  return href ? <Link href={href}>{card}</Link> : card;
}
