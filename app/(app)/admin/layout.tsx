import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("user_id", user.id)
    .single();

  if (!profile || profile.role !== "admin") redirect("/dashboard");

  const navItems = [
    { href: "/admin", label: "Overview", exact: true },
    { href: "/admin/orders", label: "Pembayaran" },
    { href: "/admin/users", label: "Users" },
  ];

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-56 flex-shrink-0 border-r border-gray-200 bg-gray-50 flex flex-col">
        <div className="px-5 py-5 border-b border-gray-200">
          <p className="font-bold text-sm">Admin Panel</p>
          <p className="text-xs text-gray-400 mt-0.5 truncate">{user.email}</p>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map((item) => (
            <AdminNavLink key={item.href} href={item.href} label={item.label} />
          ))}
        </nav>
        <div className="px-3 py-4 border-t border-gray-200">
          <Link
            href="/dashboard"
            className="block w-full rounded-md px-3 py-2 text-xs text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors"
          >
            ← Kembali ke App
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
}

// Server-side active link check via pathname in URL
// Using a client component for the active state
function AdminNavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="block rounded-md px-3 py-2 text-sm text-gray-700 hover:bg-gray-200 hover:text-gray-900 transition-colors"
    >
      {label}
    </Link>
  );
}
