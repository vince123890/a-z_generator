"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function UserRoleEditor({
  userId,
  currentRole,
}: {
  userId: string;
  currentRole: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  async function handleToggle() {
    const newRole = currentRole === "admin" ? "user" : "admin";
    const label = newRole === "admin" ? "promote ke Admin" : "demote ke User";

    if (!confirm(`Yakin ${label} untuk user ini?`)) return;

    setLoading(true);
    try {
      const res = await fetch("/api/admin/users/update-role", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, role: newRole }),
      });
      if (res.ok) {
        router.refresh();
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleToggle}
      disabled={loading}
      className={`rounded px-2 py-1 text-xs font-medium border transition-colors disabled:opacity-50 ${
        currentRole === "admin"
          ? "border-purple-300 text-purple-700 hover:bg-purple-50"
          : "border-gray-200 text-gray-500 hover:bg-gray-50"
      }`}
    >
      {loading ? "..." : currentRole === "admin" ? "Demote ke User" : "Promote ke Admin"}
    </button>
  );
}
