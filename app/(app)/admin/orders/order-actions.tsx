"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function AdminOrderActions({
  orderId,
  userId,
  tier,
}: {
  orderId: string;
  userId: string;
  tier: string;
}) {
  const router = useRouter();
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState<"verify" | "reject" | null>(null);
  const [error, setError] = useState("");

  async function handle(action: "verify" | "reject") {
    setLoading(action);
    setError("");
    try {
      const res = await fetch(`/api/admin/${action}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, userId, tier, adminNotes: notes }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal memproses");
        return;
      }
      router.refresh();
    } finally {
      setLoading(null);
    }
  }

  return (
    <div className="space-y-2 pt-2 border-t border-gray-100">
      <input
        type="text"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Catatan admin (opsional)"
        className="w-full rounded-md border border-gray-200 px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-black"
      />
      {error && <p className="text-xs text-red-600">{error}</p>}
      <div className="flex gap-2">
        <button
          onClick={() => handle("verify")}
          disabled={loading !== null}
          className="rounded-md bg-green-600 px-4 py-1.5 text-xs font-medium text-white hover:bg-green-700 disabled:opacity-50"
        >
          {loading === "verify" ? "Memverifikasi..." : "✓ Verifikasi & Aktifkan"}
        </button>
        <button
          onClick={() => handle("reject")}
          disabled={loading !== null}
          className="rounded-md border border-red-300 px-4 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
        >
          {loading === "reject" ? "Menolak..." : "✕ Tolak"}
        </button>
      </div>
    </div>
  );
}
