"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { TierFeatures } from "@/lib/billing";

export function PricingCard({
  tier,
  featured,
  isLoggedIn,
  currentTier,
}: {
  tier: TierFeatures;
  featured: boolean;
  isLoggedIn: boolean;
  currentTier: string | null;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const tierKey = tier.name.toLowerCase();
  const isCurrent = currentTier === tierKey;

  async function handleChoose() {
    if (!isLoggedIn) {
      router.push("/login");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/payment/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tier: tierKey }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal membuat order");
        return;
      }
      router.push(`/payment/${data.orderId}`);
    } finally {
      setLoading(false);
    }
  }

  const rows: { label: string; value: string }[] = [
    { label: "Produk/bulan", value: tier.quota },
    { label: "Modul output", value: tier.modules },
    { label: "Product Council", value: tier.council },
    { label: "Export", value: tier.export },
    { label: "Support", value: tier.support },
    { label: "Kolaborasi tim", value: tier.team },
    { label: "Close access", value: "Hari ke-31 jika tidak renewal" },
  ];

  return (
    <div
      className={`rounded-lg border p-5 flex flex-col ${
        featured ? "border-black shadow-md" : "border-gray-200"
      }`}
    >
      {featured && (
        <div className="mb-3">
          <span className="rounded-full bg-black px-2 py-0.5 text-xs font-medium text-white">
            Populer
          </span>
        </div>
      )}
      <h2 className="text-xl font-bold">{tier.name}</h2>
      <p className="text-2xl font-bold mt-1 mb-4">{tier.price}</p>

      <ul className="space-y-2 text-sm flex-1 mb-5">
        {rows.map((row) => (
          <li key={row.label} className="flex justify-between gap-2 border-b border-gray-100 pb-2 last:border-0">
            <span className="text-gray-500 flex-shrink-0">{row.label}</span>
            <span className="text-right">{row.value}</span>
          </li>
        ))}
      </ul>

      {error && <p className="text-xs text-red-600 mb-2">{error}</p>}

      <button
        onClick={handleChoose}
        disabled={loading || isCurrent}
        className={`w-full rounded-md py-2 text-sm font-medium transition-colors disabled:opacity-50 ${
          featured
            ? "bg-black text-white hover:bg-gray-800"
            : "border border-gray-300 hover:bg-gray-50"
        }`}
      >
        {isCurrent ? "Paket Aktif" : loading ? "Memproses..." : "Pilih Paket"}
      </button>
    </div>
  );
}
