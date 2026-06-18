import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { LogoutButton } from "./logout-button";
import { DeleteProductButton } from "./delete-product-button";
import { isNearExpiry, TIER_LABELS } from "@/lib/billing";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const [{ data: products }, { data: profile }] = await Promise.all([
    supabase
      .from("products")
      .select("id, title, input_idea, created_at")
      .order("created_at", { ascending: false }),
    supabase
      .from("profiles")
      .select("tier, status, expires_at, usage_count_this_month, role")
      .eq("user_id", user!.id)
      .single(),
  ]);

  const nearExpiry = isNearExpiry(profile?.expires_at ?? null);
  const isCloseAccess = profile?.status === "close_access";
  const isPending = !profile || profile.status === "pending";
  const tierLabel = profile?.tier ? TIER_LABELS[profile.tier as keyof typeof TIER_LABELS] : null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      {/* Near-expiry banner */}
      {nearExpiry && profile?.expires_at && (
        <div className="mb-5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 flex items-center justify-between gap-4">
          <p className="text-sm text-amber-800">
            Akses <strong>{tierLabel}</strong> berakhir{" "}
            <strong>{new Date(profile.expires_at).toLocaleDateString("id-ID", { day: "numeric", month: "long" })}</strong>.
          </p>
          <Link href="/pricing" className="flex-shrink-0 rounded-md bg-amber-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-amber-700">
            Renewal
          </Link>
        </div>
      )}

      {/* Close access banner */}
      {isCloseAccess && (
        <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 flex items-center justify-between gap-4">
          <p className="text-sm text-red-800">
            Akses berakhir. Riwayat strategi masih bisa dibaca, tapi generate baru tidak bisa.
          </p>
          <Link href="/pricing" className="flex-shrink-0 rounded-md bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700">
            Renewal
          </Link>
        </div>
      )}

      {/* No active plan banner */}
      {isPending && !isCloseAccess && (
        <div className="mb-5 rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 flex items-center justify-between gap-4">
          <p className="text-sm text-gray-600">Pilih paket untuk mulai generate strategi produk.</p>
          <Link href="/pricing" className="flex-shrink-0 rounded-md bg-black px-3 py-1.5 text-xs font-medium text-white hover:bg-gray-800">
            Lihat Paket
          </Link>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between mb-7">
        <div>
          <h1 className="text-xl font-semibold">Produk Saya</h1>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-xs text-gray-500">{user?.email}</span>
            {tierLabel && profile?.status === "active" && (
              <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600 font-medium">
                {tierLabel}
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          {!isPending && !isCloseAccess && (
            <Link
              href="/wizard"
              className="rounded-md bg-black px-3 py-1.5 text-xs font-medium text-white hover:bg-gray-800"
            >
              + Produk Baru
            </Link>
          )}
          <LogoutButton />
        </div>
      </div>

      {/* Usage info */}
      {profile?.status === "active" && profile.tier !== "business" && (
        <p className="text-xs text-gray-400 mb-3 text-right">
          {profile.usage_count_this_month ?? 0} produk dibuat bulan ini
        </p>
      )}

      {(!products || products.length === 0) && (
        <div className="rounded-lg border border-dashed border-gray-300 p-12 text-center">
          <p className="text-gray-500 mb-4 text-sm">
            Belum ada produk. Mulai buat strategi A-Z untuk produkmu.
          </p>
          {!isPending && !isCloseAccess ? (
            <Link href="/wizard" className="rounded-md bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800">
              Buat Produk Pertama
            </Link>
          ) : (
            <Link href="/pricing" className="rounded-md bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800">
              Pilih Paket untuk Mulai
            </Link>
          )}
        </div>
      )}

      {products && products.length > 0 && (
        <ul className="space-y-2">
          {products.map((product) => (
            <li key={product.id} className="relative">
              <Link
                href={`/product/${product.id}`}
                className="block rounded-lg border border-gray-200 p-4 pr-16 hover:border-black transition-colors"
              >
                <h2 className="font-medium text-sm">{product.title}</h2>
                <p className="text-xs text-gray-500 line-clamp-1 mt-0.5">{product.input_idea}</p>
                <p className="text-xs text-gray-400 mt-1">
                  {new Date(product.created_at).toLocaleString("id-ID")}
                </p>
              </Link>
              <div className="absolute right-3 top-3">
                <DeleteProductButton productId={product.id} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
