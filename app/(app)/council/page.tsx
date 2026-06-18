"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import type { CoreProfile } from "@/lib/gemini";

const QUESTIONS: { key: string; question: string }[] = [
  {
    key: "provenProblem",
    question:
      "Ceritakan satu kali kamu berhasil menyelesaikan masalah sendiri tanpa bantuan orang lain (contoh: berhasil turun berat badan, lunas hutang, belajar skill baru sampai jago, dll). Apa masalahnya dan bagaimana kamu menyelesaikannya?",
  },
  {
    key: "askedForHelp",
    question:
      "Hal apa yang paling sering orang lain minta bantuan atau nasihat dari kamu? Ceritakan satu contoh nyata kapan itu terjadi.",
  },
  {
    key: "consistency",
    question:
      "Ceritakan satu hal yang pernah kamu kerjakan secara konsisten (tanpa berhenti) dalam waktu cukup lama. Berapa lama, dan apa yang membuatmu bisa konsisten?",
  },
  {
    key: "giveUpPattern",
    question:
      "Ceritakan satu kali kamu berhenti atau menyerah dari sebuah rencana/proyek. Apa yang terjadi sampai kamu berhenti?",
  },
  {
    key: "resources",
    question:
      "Berapa jam per minggu yang realistis bisa kamu luangkan untuk produk baru, dan berapa modal (uang) yang kamu siap keluarkan di awal? Sebutkan juga platform/komunitas yang sudah kamu punya (kalau ada).",
  },
];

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

export default function CouncilPage() {
  const supabase = createClient();

  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<CoreProfile | null>(null);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [currentAnswer, setCurrentAnswer] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data } = await supabase
        .from("profiles")
        .select("core_profile")
        .eq("user_id", user.id)
        .single();

      if (data?.core_profile) setProfile(data.core_profile as CoreProfile);
      setLoading(false);
    }
    load();
  }, [supabase]);

  function handleNext() {
    const updated = { ...answers, [QUESTIONS[step].key]: currentAnswer };
    setAnswers(updated);
    setCurrentAnswer("");

    if (step + 1 < QUESTIONS.length) {
      setStep(step + 1);
    } else {
      handleFinish(updated);
    }
  }

  async function handleFinish(finalAnswers: Record<string, string>) {
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/council/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: finalAnswers }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal menyusun profil");
      setProfile(data.coreProfile);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan");
    } finally {
      setSubmitting(false);
    }
  }

  function handleRestart() {
    setProfile(null);
    setStep(0);
    setAnswers({});
    setCurrentAnswer("");
    setError(null);
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <p className="text-sm text-gray-500">Memuat...</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-xl font-semibold mb-1">Product Council</h1>
      <p className="text-gray-500 mb-8 text-sm">
        Ceritakan dirimu lewat 5 pertanyaan singkat. AI akan menyusun profil yang dipakai
        untuk menilai apakah ide produkmu realistis berdasarkan siapa kamu sebenarnya —
        bukan saran generik.
      </p>

      {!profile && (
        <div className="space-y-4">
          <div className="rounded-lg border border-gray-200 p-4">
            <p className="text-xs text-gray-400 mb-2">
              Pertanyaan {step + 1} dari {QUESTIONS.length}
            </p>
            <p className="font-medium text-sm mb-3">{QUESTIONS[step].question}</p>
            <textarea
              value={currentAnswer}
              onChange={(e) => setCurrentAnswer(e.target.value)}
              rows={5}
              placeholder="Ceritakan dengan contoh nyata..."
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          {error && <ErrorMessage message={error} />}

          <div className="flex items-center justify-between">
            <div className="flex gap-1.5">
              {QUESTIONS.map((_, i) => (
                <div
                  key={i}
                  className={`h-1.5 w-6 rounded-full ${i <= step ? "bg-black" : "bg-gray-200"}`}
                />
              ))}
            </div>
            <button
              onClick={handleNext}
              disabled={!currentAnswer.trim() || submitting}
              className="rounded-md bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50"
            >
              {submitting
                ? "Menyusun profil..."
                : step + 1 < QUESTIONS.length
                ? "Lanjut"
                : "Selesai & Susun Profil"}
            </button>
          </div>
        </div>
      )}

      {profile && (
        <div className="space-y-6">
          <div className="rounded-lg border border-gray-200 p-4">
            <h2 className="font-semibold mb-3">Profil Kamu</h2>
            <div className="space-y-3 text-sm">
              <p className="whitespace-pre-wrap">{profile.summary}</p>

              <div>
                <h3 className="text-xs font-medium text-gray-500 mb-1">Skill Terbukti</h3>
                <ul className="list-disc list-inside space-y-0.5">
                  {profile.provenSkills.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-medium text-gray-500 mb-1">Bukti Permintaan dari Orang Lain</h3>
                <ul className="list-disc list-inside space-y-0.5">
                  {profile.evidenceOfDemand.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-medium text-gray-500 mb-1">Pola Konsistensi</h3>
                <p>{profile.consistencyPattern}</p>
              </div>

              <div>
                <h3 className="text-xs font-medium text-gray-500 mb-1">Risiko Burnout</h3>
                <p>{profile.burnoutRisk}</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <h3 className="text-xs font-medium text-gray-500 mb-1">Jam/Minggu</h3>
                  <p>{profile.weeklyHours}</p>
                </div>
                <div>
                  <h3 className="text-xs font-medium text-gray-500 mb-1">Modal Awal</h3>
                  <p>{profile.startingCapital}</p>
                </div>
              </div>

              {profile.existingPlatforms.length > 0 && (
                <div>
                  <h3 className="text-xs font-medium text-gray-500 mb-1">Platform yang Sudah Dimiliki</h3>
                  <ul className="list-disc list-inside space-y-0.5">
                    {profile.existingPlatforms.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          <p className="text-sm text-gray-500">
            Profil ini sekarang dipakai untuk menganalisis produk-produkmu. Buka salah satu
            produk di{" "}
            <Link href="/dashboard" className="underline font-medium">
              Dashboard
            </Link>{" "}
            dan klik &quot;Analisis Council&quot; untuk melihat hasilnya.
          </p>

          <button
            onClick={handleRestart}
            className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-50"
          >
            Isi Ulang Profil
          </button>
        </div>
      )}
    </div>
  );
}
