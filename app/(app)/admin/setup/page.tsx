import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { SetupAdminButton } from "./setup-admin-button";

export default async function AdminSetupPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  // Cek apakah sudah ada admin di sistem
  const { count } = await supabase
    .from("profiles")
    .select("*", { count: "exact", head: true })
    .eq("role", "admin");

  // Jika sudah ada admin, halaman ini tidak bisa diakses
  if (count && count > 0) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <h1 className="text-2xl font-bold mb-2">Setup Admin Pertama</h1>
        <p className="text-gray-500 text-sm mb-6">
          Belum ada admin di sistem ini. Klik tombol di bawah untuk menjadikan akun kamu
          ({user.email}) sebagai admin pertama.
        </p>
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 mb-6 text-sm text-amber-800">
          Halaman ini hanya bisa diakses selama belum ada admin sama sekali.
          Setelah kamu jadi admin, halaman ini akan otomatis tertutup.
        </div>
        <SetupAdminButton userId={user.id} email={user.email ?? ""} />
      </div>
    </div>
  );
}
