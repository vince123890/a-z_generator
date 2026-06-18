export type Tier = "starter" | "pro" | "business" | "beta";
export type AccountStatus = "pending" | "active" | "close_access" | "dormant";

export const TIER_PRICES: Record<Exclude<Tier, "beta">, number> = {
  starter: 99000,
  pro: 299000,
  business: 599000,
};

export const TIER_QUOTA: Record<Tier, number | null> = {
  starter: 5,
  pro: 20,
  business: null, // unlimited
  beta: 20, // same as pro
};

export const TIER_LABELS: Record<Tier, string> = {
  starter: "Starter",
  pro: "Pro",
  business: "Business",
  beta: "Beta",
};

export interface TierFeatures {
  name: string;
  price: string;
  quota: string;
  modules: string;
  council: string;
  export: string;
  support: string;
  team: string;
}

export const TIER_FEATURES: TierFeatures[] = [
  {
    name: "Starter",
    price: "Rp 99.000/bln",
    quota: "5 produk/bulan",
    modules: "Positioning, Copywriting, Pricing",
    council: "Basic (1 profil)",
    export: "Copy text",
    support: "Email (3 hari kerja)",
    team: "—",
  },
  {
    name: "Pro",
    price: "Rp 299.000/bln",
    quota: "20 produk/bulan",
    modules: "Full (+ SEO, Landing Page, Promosi)",
    council: "Mendalam (up to 3 profil)",
    export: "Copy text + PDF",
    support: "Prioritas (1 hari kerja)",
    team: "—",
  },
  {
    name: "Business",
    price: "Rp 599.000/bln",
    quota: "Unlimited",
    modules: "Full + semua fitur baru",
    council: "Advanced (unlimited profil)",
    export: "Copy text + PDF + API",
    support: "Premium (same day)",
    team: "✓ Up to 5 seat",
  },
];

export function generateUniqueCode(): string {
  const now = new Date();
  const yymm = `${String(now.getFullYear()).slice(2)}${String(now.getMonth() + 1).padStart(2, "0")}`;
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `AZ-${yymm}-${rand}`;
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(amount);
}

export function isNearExpiry(expiresAt: string | null): boolean {
  if (!expiresAt) return false;
  const diff = new Date(expiresAt).getTime() - Date.now();
  return diff > 0 && diff <= 7 * 24 * 60 * 60 * 1000;
}

export function isExpired(expiresAt: string | null): boolean {
  if (!expiresAt) return true;
  return new Date(expiresAt).getTime() <= Date.now();
}
