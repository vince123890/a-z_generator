"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";

export function PaymentForm({ orderId }: { orderId: string }) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [senderName, setSenderName] = useState("");
  const [senderBank, setSenderBank] = useState("");
  const [transferDate, setTransferDate] = useState("");
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const file = fileRef.current?.files?.[0];
    if (!senderName || !senderBank || !transferDate || !file) {
      setError("Semua field wajib diisi, termasuk file bukti transfer");
      return;
    }

    setLoading(true);
    setError("");

    const formData = new FormData();
    formData.append("orderId", orderId);
    formData.append("senderName", senderName);
    formData.append("senderBank", senderBank);
    formData.append("transferDate", transferDate);
    formData.append("proof", file);

    try {
      const res = await fetch("/api/payment/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal upload bukti");
        return;
      }
      setSubmitted(true);
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-lg border border-green-200 bg-green-50 p-5 text-sm text-green-800">
        <p className="font-semibold mb-1">Bukti pembayaran sudah kami terima!</p>
        <p>Akses akan diaktifkan dalam 1×24 jam kerja. Kamu akan mendapat notifikasi email setelah akses aktif.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="font-semibold text-sm">Upload Bukti Transfer</h2>

      <div>
        <label className="block text-sm font-medium mb-1">Nama Lengkap Pengirim</label>
        <input
          type="text"
          value={senderName}
          onChange={(e) => setSenderName(e.target.value)}
          placeholder="Sesuai nama di rekening bank"
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Bank Asal Transfer</label>
        <input
          type="text"
          value={senderBank}
          onChange={(e) => setSenderBank(e.target.value)}
          placeholder="Contoh: BCA, Mandiri, BNI, GoPay, dll"
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Tanggal & Jam Transfer</label>
        <input
          type="datetime-local"
          value={transferDate}
          onChange={(e) => setTransferDate(e.target.value)}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">
          Bukti Transfer <span className="text-gray-400 font-normal">(JPG, PNG, atau PDF · maks 5MB)</span>
        </label>
        <div
          onClick={() => fileRef.current?.click()}
          className="cursor-pointer rounded-md border-2 border-dashed border-gray-300 px-4 py-6 text-center text-sm text-gray-500 hover:border-gray-400 transition-colors"
        >
          {fileName ? (
            <span className="text-gray-800 font-medium">{fileName}</span>
          ) : (
            <>Klik atau drag & drop file di sini</>
          )}
        </div>
        <input
          ref={fileRef}
          type="file"
          accept=".jpg,.jpeg,.png,.pdf"
          className="hidden"
          onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
        />
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-md bg-black px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50"
      >
        {loading ? "Mengirim..." : "Kirim Bukti Transfer"}
      </button>
    </form>
  );
}
