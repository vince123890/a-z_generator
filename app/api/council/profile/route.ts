import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { buildCoreProfile } from "@/lib/gemini";
import { getUserGeminiApiKey } from "@/lib/get-user-api-key";

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { answers } = await request.json();

  if (!answers || typeof answers !== "object") {
    return NextResponse.json({ error: "answers is required" }, { status: 400 });
  }

  const apiKey = await getUserGeminiApiKey(supabase, user.id);
  if (!apiKey) {
    return NextResponse.json(
      { error: "Belum ada API key Gemini. Tambahkan dulu di halaman Settings." },
      { status: 400 }
    );
  }

  try {
    const coreProfile = await buildCoreProfile(apiKey, answers);

    const { error } = await supabase
      .from("profiles")
      .upsert({ user_id: user.id, core_profile: coreProfile, updated_at: new Date().toISOString() });

    if (error) {
      console.error(error);
      return NextResponse.json({ error: "Gagal menyimpan profil" }, { status: 500 });
    }

    return NextResponse.json({ coreProfile });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Gagal menyusun profil" }, { status: 500 });
  }
}
