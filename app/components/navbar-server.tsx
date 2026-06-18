import { createClient } from "@/lib/supabase/server";
import { Navbar } from "./navbar";

export async function NavbarServer() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  let isAdmin = false;
  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("user_id", user.id)
      .single();
    isAdmin = profile?.role === "admin";
  }

  return (
    <Navbar
      isLoggedIn={!!user}
      userEmail={user?.email}
      isAdmin={isAdmin}
    />
  );
}
