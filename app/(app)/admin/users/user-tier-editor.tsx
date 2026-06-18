"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const TIERS = ["none", "starter", "pro", "business", "beta"] as const;
const STATUSES = ["pending", "active", "close_access", "dormant"] as const;

export function UserTierEditor({
  userId,
  currentTier,
  currentStatus,
}: {
  userId: string;
  currentTier: string;
  currentStatus: string;
}) {
  const router = useRouter();
  const [tier, setTier] = useState(currentTier);
  const [status, setStatus] = useState(currentStatus);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  async function handleSave() {
    setLoading(true);
    setSaved(false);
    try {
      const res = await fetch("/api/admin/users/update-tier", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, tier, status }),
      });
      if (res.ok) {
        setSaved(true);
        router.refresh();
        setTimeout(() => setSaved(false), 2000);
      }
    } finally {
      setLoading(false);
    }
  }

  const changed = tier !== currentTier || status !== currentStatus;

  return (
    <div className="flex items-center gap-1.5">
      <select
        value={tier}
        onChange={(e) => setTier(e.target.value)}
        className="rounded border border-gray-200 px-1.5 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-black"
      >
        {TIERS.map((t) => (
          <option key={t} value={t}>{t}</option>
        ))}
      </select>
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="rounded border border-gray-200 px-1.5 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-black"
      >
        {STATUSES.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>
      {changed && (
        <button
          onClick={handleSave}
          disabled={loading}
          className="rounded bg-black text-white px-2 py-1 text-xs font-medium hover:bg-gray-800 disabled:opacity-50"
        >
          {loading ? "..." : saved ? "✓" : "Simpan"}
        </button>
      )}
    </div>
  );
}
