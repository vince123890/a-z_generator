import { SupabaseClient } from "@supabase/supabase-js";

export async function getUserGeminiApiKey(
  supabase: SupabaseClient,
  userId: string
): Promise<string | null> {
  const { data } = await supabase
    .from("profiles")
    .select("gemini_api_key")
    .eq("user_id", userId)
    .single();

  return data?.gemini_api_key || null;
}
