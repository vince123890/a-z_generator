"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { BrainstormIdea } from "@/lib/gemini";
import { TIER_PRICES, formatRupiah } from "@/lib/billing";

function ErrorMessage({ message }: { message: string }) {
  if (message.includes("Settings")) {
    const [before, after] = message.split("Settings");
    return (
      <p className="text-sm text-red-600">
        {before}
        <Link href="/settings" className="underline font-medium">
          Settings
        </Link>
        {after}
      </p>
    );
  }
  return <p className="text-sm text-red-600">{message}</p>;
}

export default function WizardPage() {
  const router = useRouter();
  const supabase = createClient();

  const [hasIdea, setHasIdea] = useState<"yes" | "no" | null>(null);
  const [idea, setIdea] = useState("");
  const [interest, setInterest] = useState("");
  const [ideas, setIdeas] = useState<BrainstormIdea[]>([]);
  const [loadingBrainstorm, setLoadingBrainstorm] = useState(false);
  const [loadingGenerate, setLoadingGenerate] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [checkingProfile, setCheckingProfile] = useState(true);
  const [hasCoreProfile, setHasCoreProfile] = useState(true);
  const [skipProfilePrompt, setSkipProfilePrompt] = useState(false);
  const [accessStatus, setAccessStatus] = useState<"active" | "blocked" | null>(null);
  const [paywallMessage, setPaywallMessage] = useState("");

  useEffect(() => {
    async function checkProfile() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setCheckingProfile(false);
        return;
      }

      const { data } = await supabase
        .from("profiles")
        .select("core_profile, status, tier, expires_at")
        .eq("user_id", user.id)
        .single();

      setHasCoreProfile(!!data?.core_profile);

      const status = data?.status;
      const expiresAt = data?.expires_at;
      const isExpired = expiresAt ? new Date(expiresAt).getTime() <= Date.now() : true;

      if (!data || status === "pending" || data.tier === "none") {
        setAccessStatus("blocked");
        setPaywallMessage("Pilih paket terlebih dahulu untuk bisa generate strategi produk.");
      } else if (status === "close_access" || (status === "active" && isExpired)) {
        setAccessStatus("blocked");
        setPaywallMessage("Akses kamu sudah berakhir. Lakukan renewal untuk lanjut generate strategi baru.");
      } else if (status === "active") {
        setAccessStatus("active");
      } else {
        setAccessStatus("blocked");
        setPaywallMessage("Akses belum aktif.");
      }

      setCheckingProfile(false);
    }
    checkProfile();
  }, [supabase]);

  async function handleBrainstorm(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoadingBrainstorm(true);
    setIdeas([]);

    try {
      const res = await fetch("/api/brainstorm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ interest }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal generate ide");
      setIdeas(data.ideas);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan");
    } finally {
      setLoadingBrainstorm(false);
    }
  }

  async function handleGenerate(selectedIdea: string) {
    setError(null);
    setLoadingGenerate(true);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idea: selectedIdea }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.paywall) {
          setAccessStatus("blocked");
          setPaywallMessage(data.error);
          return;
        }
        throw new Error(data.error || "Gagal generate strategi");
      }
      router.push(`/product/${data.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan");
      setLoadingGenerate(false);
    }
  }

  if (checkingProfile) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <p className="text-sm text-gray-500">Memuat...</p>
      </div>
    );
  }

  if (accessStatus === "blocked") {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <Link href="/dashboard" className="text-sm text-gray-500 hover:underline">
          ← Kembali ke Dashboard
        </Link>
        <div className="mt-8 rounded-lg border border-gray-200 p-8 text-center">
          <div className="text-4xl mb-4">🔒</div>
          <h2 className="text-lg font-semibold mb-2">Generate Strategi Tidak Tersedia</h2>
          <p className="text-sm text-gray-500 mb-6 max-w-sm mx-auto">{paywallMessage}</p>
          <div className="grid gap-3 sm:grid-cols-3 text-left mb-6">
            {(["starter", "pro", "business"] as const).map((t) => (
              <div key={t} className="rounded-md border border-gray-200 p-3">
                <p className="font-semibold text-sm capitalize">{t}</p>
                <p className="text-xs text-gray-500 mt-0.5">{formatRupiah(TIER_PRICES[t])}/bulan</p>
              </div>
            ))}
          </div>
          <Link
            href="/pricing"
            className="inline-block rounded-md bg-black px-6 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
          >
            Lihat Paket & Harga
          </Link>
        </div>
      </div>
    );
  }

  if (!hasCoreProfile && !skipProfilePrompt) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <h1 className="text-2xl font-bold mb-1">Buat Strategi Produk</h1>
        <div className="mt-8 rounded-lg border border-gray-300 p-6">
          <h2 className="font-semibold mb-2">Isi Profil Council Dulu (Disarankan)</h2>
          <p className="text-sm text-gray-500 mb-4">
            Sebelum membuat strategi, isi 5 pertanyaan singkat di Product Council. Ini
            membantu sistem menilai ide produkmu berdasarkan profil nyatamu — skill
            terbukti, sumber daya, dan pola kerja — supaya rekomendasi langkah
            selanjutnya lebih sesuai dengan kemampuanmu.
          </p>
          <div className="flex gap-3">
            <Link
              href="/council"
              className="rounded-md bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
            >
              Isi Profil Council
            </Link>
            <button
              onClick={() => setSkipProfilePrompt(true)}
              className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-50"
            >
              Lewati untuk Sekarang
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-2xl font-bold mb-1">Buat Strategi Produk</h1>
      <p className="text-gray-500 mb-8">
        Mulai dari ide yang sudah ada, atau biarkan AI mengusulkan ide untukmu.
      </p>

      {hasIdea === null && (
        <div className="grid gap-4 sm:grid-cols-2">
          <button
            onClick={() => setHasIdea("yes")}
            className="rounded-lg border border-gray-300 p-6 text-left hover:border-black transition-colors"
          >
            <h2 className="font-semibold mb-1">Saya sudah punya ide</h2>
            <p className="text-sm text-gray-500">
              Masukkan ide produkmu, AI akan menyusun strategi A-Z.
            </p>
          </button>
          <button
            onClick={() => setHasIdea("no")}
            className="rounded-lg border border-gray-300 p-6 text-left hover:border-black transition-colors"
          >
            <h2 className="font-semibold mb-1">Saya belum punya ide</h2>
            <p className="text-sm text-gray-500">
              Ceritakan minat/niche-mu, AI akan mengusulkan beberapa ide produk.
            </p>
          </button>
        </div>
      )}

      {hasIdea === "yes" && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              Ceritakan ide produkmu
            </label>
            <textarea
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              rows={5}
              placeholder="Contoh: Aplikasi pencatat keuangan untuk UMKM yang terintegrasi dengan WhatsApp..."
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>
          {error && <ErrorMessage message={error} />}
          <div className="flex gap-3">
            <button
              onClick={() => setHasIdea(null)}
              className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-50"
            >
              Kembali
            </button>
            <button
              onClick={() => handleGenerate(idea)}
              disabled={!idea.trim() || loadingGenerate}
              className="rounded-md bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50"
            >
              {loadingGenerate ? "Menyusun strategi..." : "Generate Strategi A-Z"}
            </button>
          </div>
        </div>
      )}

      {hasIdea === "no" && (
        <div className="space-y-4">
          <form onSubmit={handleBrainstorm} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Ceritakan minat, skill, atau niche-mu
              </label>
              <textarea
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                rows={4}
                placeholder="Contoh: Saya suka desain grafis dan punya pengalaman jadi freelancer 3 tahun..."
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
            {error && <ErrorMessage message={error} />}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setHasIdea(null)}
                className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-50"
              >
                Kembali
              </button>
              <button
                type="submit"
                disabled={!interest.trim() || loadingBrainstorm}
                className="rounded-md bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50"
              >
                {loadingBrainstorm ? "Mencari ide..." : "Cari Ide Produk"}
              </button>
            </div>
          </form>

          {ideas.length > 0 && (
            <div className="space-y-3 pt-4">
              <h3 className="font-semibold">Pilih salah satu ide:</h3>
              <p className="text-xs text-gray-500">
                Catatan kecocokan (jika ada) berdasarkan profil Council kamu — keputusan tetap di tanganmu.
              </p>
              {ideas.map((item, i) => (
                <button
                  key={i}
                  onClick={() => handleGenerate(item.idea)}
                  disabled={loadingGenerate}
                  className="block w-full rounded-lg border border-gray-300 p-4 text-left text-sm hover:border-black transition-colors disabled:opacity-50"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p>{item.idea}</p>
                    {item.fitScore !== undefined && (
                      <span className="flex-shrink-0 rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700">
                        {item.fitScore}% cocok
                      </span>
                    )}
                  </div>
                  {item.fitNote && (
                    <p className="mt-2 text-xs text-gray-500">
                      <span className="font-medium text-gray-600">Catatan kecocokan: </span>
                      {item.fitNote}
                    </p>
                  )}
                </button>
              ))}
              {loadingGenerate && (
                <p className="text-sm text-gray-500">Menyusun strategi A-Z...</p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
