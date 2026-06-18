"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function WelcomeDismiss() {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(false);

  async function handleStart() {
    setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await supabase
        .from("profiles")
        .update({ welcome_seen: true })
        .eq("user_id", user.id);
    }
    router.push("/council");
  }

  async function handleSkip() {
    setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await supabase
        .from("profiles")
        .update({ welcome_seen: true })
        .eq("user_id", user.id);
    }
    router.push("/dashboard");
  }

  return (
    <div className="flex gap-3 justify-center">
      <button
        onClick={handleStart}
        disabled={loading}
        className="rounded-md bg-black px-6 py-2.5 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50"
      >
        Mulai Sekarang →
      </button>
      <button
        onClick={handleSkip}
        disabled={loading}
        className="rounded-md border border-gray-300 px-4 py-2.5 text-sm font-medium hover:bg-gray-50 disabled:opacity-50"
      >
        Lewati
      </button>
    </div>
  );
}
