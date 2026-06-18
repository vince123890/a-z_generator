"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function SetupAdminButton({ userId, email }: { userId: string; email: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSetup() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/setup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal setup admin");
        return;
      }
      router.push("/admin");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-3">
      <p className="text-sm font-medium">Akun: <span className="text-gray-600">{email}</span></p>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button
        onClick={handleSetup}
        disabled={loading}
        className="w-full rounded-md bg-black px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50"
      >
        {loading ? "Memproses..." : "Jadikan Saya Admin"}
      </button>
    </div>
  );
}
