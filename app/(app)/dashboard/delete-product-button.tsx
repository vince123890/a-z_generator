"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function DeleteProductButton({ productId }: { productId: string }) {
  const router = useRouter();
  const supabase = createClient();
  const [deleting, setDeleting] = useState(false);

  async function handleDelete(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();

    if (!confirm("Hapus produk ini? Tindakan ini tidak bisa dibatalkan.")) return;

    setDeleting(true);
    const { error } = await supabase.from("products").delete().eq("id", productId);
    if (error) {
      alert("Gagal menghapus: " + error.message);
      setDeleting(false);
      return;
    }
    router.refresh();
  }

  return (
    <button
      onClick={handleDelete}
      disabled={deleting}
      className="rounded-md border border-gray-300 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
    >
      {deleting ? "Menghapus..." : "Hapus"}
    </button>
  );
}
