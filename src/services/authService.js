
import { supabase } from "../lib/supabase";

export async function loginAdmin(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw error;

  console.log("UTILISATEUR CONNECTÉ :", data.user);

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", data.user.id);

  console.log("PROFIL RÉCUPÉRÉ :", profile);
  console.log("ERREUR PROFIL :", profileError);

  if (profileError || !profile || profile.length === 0) {
    throw new Error("Profil introuvable : " + (profileError?.message || ""));
  }

  if (profile[0].role !== "admin") {
    throw new Error("Rôle détecté : " + profile[0].role);
  }

  return data.user;
}

export async function logoutAdmin() {
  const { error } = await supabase.auth.signOut();

  if (error) {
    throw error;
  }
}

export async function getCurrentAdmin() {
  const { data, error } = await supabase.auth.getUser();

  if (error || !data.user) {
    return null;
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", data.user.id)
    .single();

  if (profileError || profile?.role !== "admin") {
    return null;
  }

  return data.user;
}
