import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { TIER_FEATURES } from "@/lib/billing";
import { PricingCard } from "./pricing-card";

export default async function PricingPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  let currentTier: string | null = null;
  let currentStatus: string | null = null;
  let expiresAt: string | null = null;

  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("tier, status, expires_at")
      .eq("user_id", user.id)
      .single();

    currentTier = profile?.tier ?? null;
    currentStatus = profile?.status ?? null;
    expiresAt = profile?.expires_at ?? null;
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold mb-2">Pilih Paket</h1>
        <p className="text-gray-500">
          Bayar via transfer bank · Akses diaktifkan dalam 1×24 jam kerja setelah verifikasi
        </p>
      </div>

      {currentTier && currentTier !== "none" && currentStatus === "active" && (
        <div className="mb-6 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          Paket aktif: <strong>{currentTier.charAt(0).toUpperCase() + currentTier.slice(1)}</strong>
          {expiresAt && (
            <> · Akses sampai <strong>{new Date(expiresAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</strong></>
          )}
        </div>
      )}

      {currentStatus === "close_access" && (
        <div className="mb-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Akses kamu sudah berakhir. Pilih paket di bawah untuk renewal dan lanjut generate strategi.
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-3 mb-10">
        {TIER_FEATURES.map((tier, i) => (
          <PricingCard
            key={tier.name}
            tier={tier}
            featured={i === 1}
            isLoggedIn={!!user}
            currentTier={currentTier}
          />
        ))}
      </div>

      <div className="rounded-lg border border-gray-200 p-6">
        <h2 className="font-semibold mb-3">Cara Berlangganan</h2>
        <ol className="space-y-2 text-sm text-gray-600 list-decimal list-inside">
          <li>Pilih paket yang sesuai kebutuhanmu</li>
          <li>Transfer sesuai nominal ke rekening yang tertera — sertakan kode unik di berita transfer</li>
          <li>Upload bukti transfer di halaman pembayaran</li>
          <li>Tim kami verifikasi dalam 1×24 jam kerja — kamu dapat email konfirmasi saat akses diaktifkan</li>
        </ol>
        <div className="mt-4 pt-4 border-t border-gray-100 text-xs text-gray-400">
          Close access terjadi otomatis pada hari ke-31 sejak aktivasi jika tidak renewal.
          Data dan riwayat strategi tetap tersimpan dan bisa dibaca meski akses berakhir.
        </div>
      </div>
    </div>
  );
}
