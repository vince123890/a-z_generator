"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";

interface NavbarProps {
  userEmail?: string | null;
  isAdmin?: boolean;
  isLoggedIn?: boolean;
}

export function Navbar({ userEmail, isAdmin, isLoggedIn }: NavbarProps) {
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href;

  return (
    <nav className="navbar">
      <Link href={isLoggedIn ? "/dashboard" : "/"} className="navbar__logo">
        ProductAI
      </Link>

      <div className="navbar__spacer" />

      <div className="navbar__links">
        {isLoggedIn ? (
          <>
            {isAdmin && (
              <Link
                href="/admin"
                className={`navbar__link navbar__link--admin${isActive("/admin") ? " navbar__link--active" : ""}`}
              >
                Admin
              </Link>
            )}
            <Link
              href="/council"
              className={`navbar__link${isActive("/council") ? " navbar__link--active" : ""}`}
            >
              Council
            </Link>
            <Link
              href="/pricing"
              className={`navbar__link${isActive("/pricing") ? " navbar__link--active" : ""}`}
            >
              Paket
            </Link>
            <Link
              href="/account"
              className={`navbar__link${isActive("/account") ? " navbar__link--active" : ""}`}
            >
              Akun
            </Link>
            <Link
              href="/settings"
              className={`navbar__link${isActive("/settings") ? " navbar__link--active" : ""}`}
            >
              Settings
            </Link>
          </>
        ) : (
          <>
            <Link href="/pricing" className="navbar__link">Harga</Link>
          </>
        )}
      </div>

      {isLoggedIn ? (
        <Link href="/wizard" className="navbar__cta">
          + Produk Baru
        </Link>
      ) : (
        <Link href="/login" className="navbar__cta">
          Mulai Gratis
        </Link>
      )}

      <ThemeToggle />
    </nav>
  );
}
