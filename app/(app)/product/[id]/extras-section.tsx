"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { EmailSequenceResult, SocialContentResult } from "@/lib/gemini";

export function EmailSequenceSection({
  productId,
  initialData,
}: {
  productId: string;
  initialData: EmailSequenceResult | null;
}) {
  const router = useRouter();
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleGenerate() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/generate/emails", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Gagal generate email sequence");
        return;
      }
      setData(json.emailSequence);
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mb-8 print:hidden">
      <div className="flex items-center justify-between border-b border-gray-200 pb-1 mb-3">
        <h2 className="text-lg font-bold">Email Sequence</h2>
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="rounded-md border border-gray-300 px-3 py-1.5 text-xs font-medium hover:bg-gray-50 disabled:opacity-50"
        >
          {loading ? "Membuat..." : data ? "Generate Ulang" : "Generate"}
        </button>
      </div>

      {error && <p className="text-sm text-red-600 mb-2">{error}</p>}

      {!data && !error && (
        <p className="text-sm text-gray-500">
          Belum ada email sequence. Klik &quot;Generate&quot; untuk membuat 3-5 email onboarding &amp; konversi.
        </p>
      )}

      {data && (
        <div className="space-y-3">
          {data.emails.map((email, i) => (
            <div key={i} className="rounded-md border border-gray-200 p-3">
              <p className="text-xs font-medium text-gray-500 mb-1">{email.type}</p>
              <p className="font-medium text-sm mb-2">{email.subject}</p>
              <p className="text-sm whitespace-pre-wrap text-gray-700">{email.body}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export function SocialContentSection({
  productId,
  initialData,
}: {
  productId: string;
  initialData: SocialContentResult | null;
}) {
  const router = useRouter();
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleGenerate() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/generate/social", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Gagal generate konten sosial media");
        return;
      }
      setData(json.socialContent);
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mb-8 print:hidden">
      <div className="flex items-center justify-between border-b border-gray-200 pb-1 mb-3">
        <h2 className="text-lg font-bold">Konten Media Sosial</h2>
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="rounded-md border border-gray-300 px-3 py-1.5 text-xs font-medium hover:bg-gray-50 disabled:opacity-50"
        >
          {loading ? "Membuat..." : data ? "Generate Ulang" : "Generate"}
        </button>
      </div>

      {error && <p className="text-sm text-red-600 mb-2">{error}</p>}

      {!data && !error && (
        <p className="text-sm text-gray-500">
          Belum ada konten media sosial. Klik &quot;Generate&quot; untuk membuat 4-6 ide konten siap posting.
        </p>
      )}

      {data && (
        <div className="space-y-3">
          {data.posts.map((post, i) => (
            <div key={i} className="rounded-md border border-gray-200 p-3">
              <p className="text-xs font-medium text-gray-500 mb-1">
                {post.platform} — {post.format}
              </p>
              <p className="text-sm whitespace-pre-wrap text-gray-700 mb-2">{post.caption}</p>
              <div className="flex flex-wrap gap-2">
                {post.hashtags.map((tag, j) => (
                  <span key={j} className="rounded-full bg-gray-100 px-2 py-0.5 text-xs">
                    #{tag.replace(/^#/, "")}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
