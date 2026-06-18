"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { ThemeToggle } from "./theme-toggle";

interface SidebarProps {
  userEmail?: string | null;
  isAdmin?: boolean;
}

const NAV = [
  { href: "/dashboard", label: "Dashboard", icon: "▤" },
  { href: "/wizard",    label: "Produk Baru", icon: "+" },
  { href: "/council",   label: "Council",     icon: "◈" },
  { href: "/pricing",   label: "Paket",       icon: "◇" },
  { href: "/account",   label: "Akun",        icon: "○" },
  { href: "/settings",  label: "Settings",    icon: "◎" },
];

export function Sidebar({ userEmail, isAdmin }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <aside className="sidebar">
      {/* Logo */}
      <Link href="/dashboard" className="sidebar__logo">
        A-Z Generator
      </Link>

      {/* Nav */}
      <nav className="sidebar__nav">
        {isAdmin && (
          <Link
            href="/admin"
            className={`sidebar__link sidebar__link--admin${pathname.startsWith("/admin") ? " sidebar__link--active" : ""}`}
          >
            <span className="sidebar__link-icon">★</span>
            Admin
          </Link>
        )}
        {NAV.map(({ href, label, icon }) => (
          <Link
            key={href}
            href={href}
            className={`sidebar__link${pathname === href || (href !== "/dashboard" && pathname.startsWith(href)) ? " sidebar__link--active" : ""}`}
          >
            <span className="sidebar__link-icon">{icon}</span>
            {label}
          </Link>
        ))}
      </nav>

      <div className="sidebar__bottom">
        {/* User info */}
        {userEmail && (
          <p className="sidebar__email" title={userEmail}>
            {userEmail}
          </p>
        )}

        {/* Theme toggle + Logout */}
        <div className="sidebar__actions">
          <ThemeToggle />
          <button onClick={handleLogout} className="sidebar__logout">
            Keluar
          </button>
        </div>
      </div>
    </aside>
  );
}
