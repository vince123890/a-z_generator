import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { brainstormIdeas, CoreProfile } from "@/lib/gemini";
import { getUserGeminiApiKey } from "@/lib/get-user-api-key";

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { interest } = await request.json();

  if (!interest || typeof interest !== "string") {
    return NextResponse.json({ error: "interest is required" }, { status: 400 });
  }

  const apiKey = await getUserGeminiApiKey(supabase, user.id);
  if (!apiKey) {
    return NextResponse.json(
      { error: "Belum ada API key Gemini. Tambahkan dulu di halaman Settings." },
      { status: 400 }
    );
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("core_profile")
    .eq("user_id", user.id)
    .single();

  try {
    const ideas = await brainstormIdeas(apiKey, interest, profile?.core_profile as CoreProfile | null);
    return NextResponse.json({ ideas });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Gagal generate ide" }, { status: 500 });
  }
}
