import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { TIER_LABELS } from "@/lib/billing";
import { WelcomeDismiss } from "./welcome-dismiss";

export default async function WelcomePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("tier, expires_at, welcome_seen")
    .eq("user_id", user.id)
    .single();

  // Jika sudah pernah lihat welcome atau belum punya tier aktif, redirect
  if (profile?.welcome_seen) redirect("/dashboard");

  const tierLabel = profile?.tier ? TIER_LABELS[profile.tier as keyof typeof TIER_LABELS] : "";
  const expiresAt = profile?.expires_at
    ? new Date(profile.expires_at).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })
    : null;

  const name = user.email?.split("@")[0] ?? "kamu";

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-lg w-full text-center space-y-6">
        <div className="text-5xl mb-2">🎉</div>
        <h1 className="text-3xl font-bold">
          Selamat datang, {name}!
        </h1>
        {tierLabel && expiresAt && (
          <p className="text-gray-500">
            Akses <strong>{tierLabel}</strong> kamu aktif sampai <strong>{expiresAt}</strong>.
          </p>
        )}

        <div className="rounded-lg border border-gray-200 p-6 text-left space-y-4">
          <h2 className="font-semibold text-center mb-2">3 langkah untuk mulai:</h2>
          {[
            {
              num: "1",
              title: "Lengkapi Profil Product Council",
              desc: "5 pertanyaan singkat agar strategi AI lebih personal sesuai skill dan kapasitasmu.",
              href: "/council",
              cta: "Isi Profil →",
            },
            {
              num: "2",
              title: "Masukkan Ide Produk Pertama",
              desc: "Punya ide? Tulis di sini. Belum ada ide? Biarkan AI mengusulkan beberapa opsi.",
              href: "/wizard",
              cta: "Buat Produk →",
            },
            {
              num: "3",
              title: "Lihat Strategi A-Z Lengkap",
              desc: "Positioning, copywriting, landing page, pricing, SEO, promosi — semua tersedia dalam hitungan detik.",
            },
          ].map((step) => (
            <div key={step.num} className="flex gap-3">
              <span className="flex-shrink-0 rounded-full bg-black text-white text-xs font-bold w-6 h-6 flex items-center justify-center">
                {step.num}
              </span>
              <div>
                <p className="font-medium text-sm">{step.title}</p>
                <p className="text-xs text-gray-500 mt-0.5">{step.desc}</p>
                {step.href && step.cta && (
                  <a href={step.href} className="text-xs font-medium underline mt-1 inline-block">
                    {step.cta}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <WelcomeDismiss />
      </div>
    </div>
  );
}
