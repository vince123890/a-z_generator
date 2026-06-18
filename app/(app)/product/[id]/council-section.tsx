"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { CouncilAnalysis } from "@/lib/gemini";
import { getStageByName } from "@/lib/progression-stages";

export function CouncilSection({
  productId,
  initialData,
  initialChecklistProgress,
}: {
  productId: string;
  initialData: CouncilAnalysis | null;
  initialChecklistProgress: Record<string, boolean>;
}) {
  const router = useRouter();
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [checklistProgress, setChecklistProgress] = useState(initialChecklistProgress);

  async function handleAnalyze() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/council/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Gagal generate analisis");
        return;
      }
      setData(json.analysis);
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  async function handleToggleChecklist(itemKey: string, checked: boolean) {
    setChecklistProgress((prev) => ({ ...prev, [itemKey]: checked }));
    try {
      await fetch("/api/council/checklist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, itemKey, checked }),
      });
    } catch {
      setChecklistProgress((prev) => ({ ...prev, [itemKey]: !checked }));
    }
  }

  const startingStage = data ? getStageByName(data.startingStageName) : undefined;

  const allChecked =
    !!startingStage &&
    startingStage.requiredOutputs.every((_, i) => checklistProgress[`${startingStage.id}-${i}`]);

  return (
    <section className="mb-8 print:hidden">
      <div className="flex items-center justify-between border-b border-gray-200 pb-1 mb-3">
        <h2 className="text-lg font-bold">Analisis Product Council</h2>
        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="rounded-md border border-gray-300 px-3 py-1.5 text-xs font-medium hover:bg-gray-50 disabled:opacity-50"
        >
          {loading ? "Menganalisis..." : data ? "Analisis Ulang" : "Analisis Council"}
        </button>
      </div>

      {error && (
        <p className="text-sm text-red-600 mb-2">
          {error.includes("Council") ? (
            <>
              {error.split("Council")[0]}
              <Link href="/council" className="underline font-medium">
                Council
              </Link>
              {error.split("Council")[1]}
            </>
          ) : (
            error
          )}
        </p>
      )}

      {!data && !error && (
        <p className="text-sm text-gray-500">
          Belum ada analisis. Klik &quot;Analisis Council&quot; untuk menilai apakah produk
          ini realistis berdasarkan profil kamu, dan dapatkan jalur progresi yang
          dipersonalisasi.
        </p>
      )}

      {data && (
        <div className="space-y-4 text-sm">
          <div>
            <h3 className="font-medium text-gray-500 text-xs mb-1">Posisi Spektrum</h3>
            <p>{data.spectrumPosition}</p>
          </div>

          <div>
            <h3 className="font-medium text-gray-500 text-xs mb-1">Gap Analysis</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs border border-gray-200">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="border border-gray-200 px-2 py-1 text-left">Dibutuhkan</th>
                    <th className="border border-gray-200 px-2 py-1 text-left">Saya Punya?</th>
                    <th className="border border-gray-200 px-2 py-1 text-left">Gap</th>
                  </tr>
                </thead>
                <tbody>
                  {data.gapAnalysis.map((row, i) => (
                    <tr key={i}>
                      <td className="border border-gray-200 px-2 py-1">{row.needed}</td>
                      <td className="border border-gray-200 px-2 py-1">{row.haveIt}</td>
                      <td className="border border-gray-200 px-2 py-1">{row.gap}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h3 className="font-medium text-gray-500 text-xs mb-1">
              Rencana Aksi — Urutan Langkah Sebelum Lanjut
            </h3>
            <div className="space-y-2">
              {data.actionPlan.map((step, i) => (
                <div key={i} className="rounded-md border border-gray-200 p-3">
                  <div className="flex items-start gap-2">
                    <span className="flex-shrink-0 rounded-full bg-black text-white text-xs font-medium w-5 h-5 flex items-center justify-center">
                      {i + 1}
                    </span>
                    <div className="flex-1">
                      <p className="font-medium mb-1">{step.title}</p>
                      <p className="text-gray-600 mb-1">
                        <span className="text-gray-500">Kenapa: </span>
                        {step.reason}
                      </p>
                      <p className="text-gray-600 mb-1">
                        <span className="text-gray-500">Caranya: </span>
                        {step.how}
                      </p>
                      <p className="text-gray-500 text-xs">Estimasi: {step.effort}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-medium text-gray-500 text-xs mb-1">Stage Mulai</h3>
            <p className="font-medium mb-1">
              {data.startingStageName}
              {startingStage && (
                <span className="ml-2 text-xs text-gray-500 font-normal">
                  ({startingStage.spectrumPosition} · estimasi {startingStage.estimatedTime})
                </span>
              )}
            </p>
            <p className="text-gray-600">{data.startingStageReason}</p>

            {startingStage && (
              <div className="mt-3 rounded-md border border-gray-200 p-3 space-y-3">
                <div>
                  <h4 className="font-medium text-xs text-gray-500 mb-1">
                    Output Wajib — Checklist Stage {startingStage.name}
                  </h4>
                  <ul className="space-y-1.5">
                    {startingStage.requiredOutputs.map((item, i) => {
                      const itemKey = `${startingStage.id}-${i}`;
                      const checked = !!checklistProgress[itemKey];
                      return (
                        <li key={itemKey} className="flex items-start gap-2">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={(e) => handleToggleChecklist(itemKey, e.target.checked)}
                            className="mt-0.5 flex-shrink-0"
                          />
                          <span className={checked ? "text-gray-400 line-through" : ""}>{item}</span>
                        </li>
                      );
                    })}
                  </ul>
                  {allChecked && (
                    <p className="mt-2 text-xs text-green-700 bg-green-50 border border-green-200 rounded-md p-2">
                      Semua output wajib stage ini sudah ditandai selesai. Klik &quot;Analisis Ulang&quot;
                      di atas untuk cek apakah kamu sudah siap naik ke stage berikutnya.
                    </p>
                  )}
                </div>

                <details className="text-xs">
                  <summary className="cursor-pointer font-medium text-gray-500">
                    Jika Stuck di Stage Ini
                  </summary>
                  <ul className="list-disc list-inside space-y-1 mt-2 text-gray-600">
                    {startingStage.ifStuck.map((tip, i) => (
                      <li key={i}>{tip}</li>
                    ))}
                  </ul>
                </details>
              </div>
            )}
          </div>

          {data.nextSteps.length > 0 && (
            <div>
              <h3 className="font-medium text-gray-500 text-xs mb-1">Jalur Progresi</h3>
              <div className="space-y-2">
                {data.nextSteps.map((step, i) => (
                  <div key={i} className="rounded-md border border-gray-200 p-3">
                    <p className="font-medium mb-1">{step.stage}</p>
                    <p className="text-gray-600 mb-1">
                      <span className="text-gray-500">Output wajib: </span>
                      {step.requiredOutput}
                    </p>
                    <p className="text-gray-600">
                      <span className="text-gray-500">Syarat naik stage: </span>
                      {step.graduationCriteria}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.nextSteps.length === 0 && (
            <div>
              <h3 className="font-medium text-gray-500 text-xs mb-1">Jalur Progresi</h3>
              <p className="text-gray-600">
                Stage ini ({data.startingStageName}) adalah stage tertinggi di jalur progresi. Fokus
                pada penguasaan dan pengulangan proses yang sudah terbukti di stage ini.
              </p>
            </div>
          )}

          <div className="space-y-2">
            {data.personalWarnings.map((warning, i) => (
              <div key={i} className="rounded-md border border-amber-200 bg-amber-50 p-3">
                <h3 className="font-medium text-amber-800 text-xs mb-1">Peringatan Personal</h3>
                <p className="text-amber-900 mb-1">{warning.risk}</p>
                <p className="text-amber-900">
                  <span className="font-medium">Mitigasi: </span>
                  {warning.mitigation}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-md border border-green-200 bg-green-50 p-3">
            <h3 className="font-medium text-green-800 text-xs mb-1">Langkah Pertama Hari Ini</h3>
            <p className="text-green-900">{data.firstActionToday}</p>
          </div>
        </div>
      )}
    </section>
  );
}
