import { supabase } from "@/lib/supabase";
import type { Session } from "@supabase/supabase-js";

export async function hasAdminRole(userId: string): Promise<boolean> {
  const { data, error } = await supabase.rpc("has_role", {
    _user_id: userId,
    _role: "admin",
  });
  if (error) throw new Error(error.message);
  return data === true;
}

export async function getAdminSession(): Promise<Session | null> {
  const {
    data: { session },
    error,
  } = await supabase.auth.getSession();
  if (error) throw new Error(error.message);
  if (!session) return null;
  const isAdmin = await hasAdminRole(session.user.id);
  if (!isAdmin) {
    await supabase.auth.signOut();
    return null;
  }
  return session;
}

export async function signInAdmin(email: string, password: string): Promise<void> {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw new Error("E-mailul sau parola nu sunt corecte.");
  if (!data.user || !(await hasAdminRole(data.user.id))) {
    await supabase.auth.signOut();
    throw new Error("Acest cont nu are drepturi de administrator.");
  }
}

export async function signOutAdmin(): Promise<void> {
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error(error.message);
}
