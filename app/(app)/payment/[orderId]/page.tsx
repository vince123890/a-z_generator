import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { TIER_LABELS, formatRupiah } from "@/lib/billing";
import { PaymentForm } from "./payment-form";

// Bank account info — ganti sesuai rekening admin
const BANK_NAME = "BCA";
const ACCOUNT_NUMBER = "1234567890";
const ACCOUNT_HOLDER = "PT Produk AZ Indonesia";

export default async function PaymentPage({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) {
  const { orderId } = await params;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: order } = await supabase
    .from("payment_orders")
    .select("id, tier, amount, unique_code, status, created_at, sender_name")
    .eq("id", orderId)
    .eq("user_id", user.id)
    .single();

  if (!order) notFound();

  const tierLabel = TIER_LABELS[order.tier as keyof typeof TIER_LABELS] ?? order.tier;
  const deadline = new Date(new Date(order.created_at).getTime() + 24 * 60 * 60 * 1000);

  return (
    <div className="mx-auto max-w-lg px-4 py-12">
      <h1 className="text-2xl font-bold mb-1">Instruksi Pembayaran</h1>
      <p className="text-sm text-gray-500 mb-8">
        Paket <strong>{tierLabel}</strong> · Order ID: <span className="font-mono text-xs">{order.id}</span>
      </p>

      {order.status === "verified" && (
        <div className="rounded-lg border border-green-200 bg-green-50 p-4 mb-6 text-sm text-green-800">
          Pembayaran sudah terverifikasi. Akses kamu sudah aktif!
        </div>
      )}

      {order.status === "rejected" && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 mb-6 text-sm text-red-800">
          Pembayaran ditolak. Silakan upload ulang bukti transfer yang valid.
        </div>
      )}

      {order.status === "expired" && (
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 mb-6 text-sm text-gray-600">
          Order ini sudah kadaluarsa (lebih dari 24 jam). Silakan buat order baru di halaman Pricing.
        </div>
      )}

      {(order.status === "pending" || order.status === "rejected") && (
        <>
          <div className="rounded-lg border border-gray-200 p-5 mb-6 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Paket</span>
              <span className="font-medium">{tierLabel}</span>
            </div>
            <div className="flex justify-between text-sm border-t border-gray-100 pt-3">
              <span className="text-gray-500">Total Transfer</span>
              <span className="text-xl font-bold">{formatRupiah(order.amount)}</span>
            </div>
            <div className="flex justify-between text-sm border-t border-gray-100 pt-3">
              <span className="text-gray-500">Bank Tujuan</span>
              <span className="font-medium">{BANK_NAME}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">No. Rekening</span>
              <span className="font-mono font-bold text-lg tracking-wider">{ACCOUNT_NUMBER}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Atas Nama</span>
              <span className="font-medium">{ACCOUNT_HOLDER}</span>
            </div>
            <div className="rounded-md bg-amber-50 border border-amber-200 p-3">
              <p className="text-xs text-amber-800 mb-1 font-medium">Wajib cantumkan kode unik ini di berita transfer:</p>
              <p className="font-mono text-xl font-bold text-amber-900 tracking-widest text-center py-1">
                {order.unique_code}
              </p>
              <p className="text-xs text-amber-700 text-center mt-1">
                Tanpa kode ini, pembayaran tidak bisa diidentifikasi
              </p>
            </div>
            <div className="text-xs text-gray-400 text-center pt-1">
              Batas waktu pembayaran:{" "}
              <strong>{deadline.toLocaleString("id-ID", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" })}</strong>
            </div>
          </div>

          {order.status === "pending" && order.sender_name ? (
            <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800">
              Bukti transfer sudah kami terima. Akses akan diaktifkan dalam 1×24 jam kerja.
              Butuh bantuan? Hubungi admin via WhatsApp.
            </div>
          ) : (
            <PaymentForm orderId={order.id} />
          )}
        </>
      )}
    </div>
  );
}
