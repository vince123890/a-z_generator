import { createClient } from "@supabase/supabase-js";

// Service role client — bypass RLS, hanya dipakai di server/API routes
// JANGAN import file ini di client components
export function createAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  );
}
