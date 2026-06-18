import { createClient } from "@/lib/supabase/server";
import { formatRupiah, TIER_LABELS } from "@/lib/billing";
import { AdminOrderActions } from "./order-actions";

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const supabase = await createClient();

  let query = supabase
    .from("payment_orders")
    .select("id, user_id, tier, amount, unique_code, status, proof_url, sender_name, sender_bank, transfer_date, created_at, admin_notes, verified_at, rejected_at")
    .order("created_at", { ascending: false });

  if (status && ["pending", "verified", "rejected", "expired"].includes(status)) {
    query = query.eq("status", status);
  }

  const { data: orders } = await query;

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

  const filterTabs = [
    { label: "Semua", value: "" },
    { label: "Pending", value: "pending" },
    { label: "Terverifikasi", value: "verified" },
    { label: "Ditolak", value: "rejected" },
    { label: "Kadaluarsa", value: "expired" },
  ];

  return (
    <div className="px-8 py-8">
      <h1 className="text-xl font-bold mb-6">Verifikasi Pembayaran</h1>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {filterTabs.map((tab) => (
          <a
            key={tab.value}
            href={tab.value ? `/admin/orders?status=${tab.value}` : "/admin/orders"}
            className={`rounded-full px-3 py-1 text-xs font-medium border transition-colors ${
              (status ?? "") === tab.value
                ? "bg-black text-white border-black"
                : "border-gray-300 text-gray-600 hover:border-gray-500"
            }`}
          >
            {tab.label}
          </a>
        ))}
      </div>

      {(!orders || orders.length === 0) && (
        <p className="text-sm text-gray-400 text-center py-12">Tidak ada order untuk filter ini.</p>
      )}

      <div className="space-y-4">
        {orders?.map((order) => (
          <div key={order.id} className="rounded-lg border border-gray-200 p-5">
            <div className="flex items-start justify-between gap-4 mb-3">
              <div>
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusColor[order.status]}`}>
                    {statusLabel[order.status]}
                  </span>
                  <span className="font-mono text-xs text-gray-400 bg-gray-50 px-2 py-0.5 rounded">
                    {order.unique_code}
                  </span>
                  <span className="text-xs text-gray-400 font-mono">{order.id}</span>
                </div>
                <p className="font-semibold">
                  {TIER_LABELS[order.tier as keyof typeof TIER_LABELS] ?? order.tier} — {formatRupiah(order.amount)}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">
                  Dibuat: {new Date(order.created_at).toLocaleString("id-ID")} ·
                  User: <span className="font-mono">{order.user_id}</span>
                </p>
                {order.verified_at && (
                  <p className="text-xs text-green-600 mt-0.5">
                    Diverifikasi: {new Date(order.verified_at).toLocaleString("id-ID")}
                  </p>
                )}
                {order.rejected_at && (
                  <p className="text-xs text-red-500 mt-0.5">
                    Ditolak: {new Date(order.rejected_at).toLocaleString("id-ID")}
                  </p>
                )}
              </div>
              {order.proof_url && (
                <a
                  href={order.proof_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 rounded-md border border-gray-300 px-3 py-1.5 text-xs font-medium hover:bg-gray-50"
                >
                  Lihat Bukti ↗
                </a>
              )}
            </div>

            {order.sender_name && (
              <div className="grid grid-cols-3 gap-2 text-xs bg-gray-50 rounded-md p-3 mb-3">
                <div><span className="text-gray-400 block">Pengirim</span>{order.sender_name}</div>
                <div><span className="text-gray-400 block">Bank</span>{order.sender_bank}</div>
                <div><span className="text-gray-400 block">Tanggal Transfer</span>{order.transfer_date}</div>
              </div>
            )}

            {order.admin_notes && (
              <p className="text-xs text-gray-500 italic mb-3 bg-yellow-50 px-3 py-2 rounded-md border border-yellow-100">
                Catatan: {order.admin_notes}
              </p>
            )}

            {order.status === "pending" && (
              <AdminOrderActions orderId={order.id} userId={order.user_id} tier={order.tier} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
