import { createClient } from "@/lib/supabase/server";
import { formatRupiah, TIER_LABELS } from "@/lib/billing";
import { UserRoleEditor } from "./user-role-editor";
import { UserTierEditor } from "./user-tier-editor";

export default async function AdminUsersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; q?: string }>;
}) {
  const { status, q } = await searchParams;
  const supabase = await createClient();

  // Ambil semua profiles (admin bisa lihat semua via RLS policy)
  let query = supabase
    .from("profiles")
    .select("user_id, role, tier, status, expires_at, activated_at, usage_count_this_month, beta_user")
    .order("activated_at", { ascending: false, nullsFirst: false });

  if (status && ["pending", "active", "close_access", "dormant"].includes(status)) {
    query = query.eq("status", status);
  }

  const { data: profiles } = await query;

  // Ambil email dari auth.users via RPC atau gunakan user_id sebagai identifier
  // Supabase tidak expose auth.users langsung, jadi tampilkan user_id
  // Admin bisa lihat email via Supabase dashboard

  const statusColor: Record<string, string> = {
    pending: "bg-gray-100 text-gray-600",
    active: "bg-green-100 text-green-700",
    close_access: "bg-amber-100 text-amber-700",
    dormant: "bg-gray-100 text-gray-400",
  };

  const statusLabel: Record<string, string> = {
    pending: "Belum Aktif",
    active: "Aktif",
    close_access: "Close Access",
    dormant: "Dormant",
  };

  const filterTabs = [
    { label: "Semua", value: "" },
    { label: "Aktif", value: "active" },
    { label: "Close Access", value: "close_access" },
    { label: "Belum Aktif", value: "pending" },
    { label: "Dormant", value: "dormant" },
  ];

  return (
    <div className="px-8 py-8">
      <h1 className="text-xl font-bold mb-6">User Management</h1>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {filterTabs.map((tab) => (
          <a
            key={tab.value}
            href={tab.value ? `/admin/users?status=${tab.value}` : "/admin/users"}
            className={`rounded-full px-3 py-1 text-xs font-medium border transition-colors ${
              (status ?? "") === tab.value
                ? "bg-black text-white border-black"
                : "border-gray-300 text-gray-600 hover:border-gray-500"
            }`}
          >
            {tab.label}
          </a>
        ))}
      </div>

      <p className="text-xs text-gray-400 mb-4">{profiles?.length ?? 0} user ditemukan</p>

      {(!profiles || profiles.length === 0) && (
        <p className="text-sm text-gray-400 text-center py-12">Tidak ada user untuk filter ini.</p>
      )}

      <div className="rounded-lg border border-gray-200 divide-y divide-gray-100">
        {profiles?.map((profile) => (
          <div key={profile.user_id} className="p-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusColor[profile.status]}`}>
                    {statusLabel[profile.status]}
                  </span>
                  {profile.role === "admin" && (
                    <span className="rounded-full bg-purple-100 text-purple-700 px-2 py-0.5 text-xs font-medium">
                      Admin
                    </span>
                  )}
                  {profile.beta_user && (
                    <span className="rounded-full bg-blue-100 text-blue-700 px-2 py-0.5 text-xs font-medium">
                      Beta
                    </span>
                  )}
                  <span className="text-xs font-medium">
                    {TIER_LABELS[profile.tier as keyof typeof TIER_LABELS] ?? profile.tier}
                  </span>
                </div>

                <p className="font-mono text-xs text-gray-400 truncate">{profile.user_id}</p>

                <div className="flex gap-4 mt-1 text-xs text-gray-500 flex-wrap">
                  {profile.activated_at && (
                    <span>Aktif: {new Date(profile.activated_at).toLocaleDateString("id-ID")}</span>
                  )}
                  {profile.expires_at && (
                    <span>
                      Berakhir:{" "}
                      <span className={new Date(profile.expires_at) < new Date() ? "text-red-500" : ""}>
                        {new Date(profile.expires_at).toLocaleDateString("id-ID")}
                      </span>
                    </span>
                  )}
                  <span>Produk bulan ini: {profile.usage_count_this_month ?? 0}</span>
                </div>
              </div>

              {/* Edit controls */}
              <div className="flex flex-col gap-2 flex-shrink-0">
                <UserTierEditor userId={profile.user_id} currentTier={profile.tier} currentStatus={profile.status} />
                <UserRoleEditor userId={profile.user_id} currentRole={profile.role} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
