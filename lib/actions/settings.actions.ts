"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/infra/supabase-server";
import type { FamilySettings } from "@/lib/domain/types";

async function requireAuth() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");
  return { supabase, user };
}

export async function getSettings(): Promise<FamilySettings> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("settings")
    .select("*")
    .eq("id", "settings")
    .single();

  if (error || !data) {
    return {
      id: "settings",
      family1Name: "Family 1",
      family2Name: "Family 2",
      startDate: new Date(),
    };
  }

  return {
    id: "settings",
    family1Name: data.family1_name,
    family2Name: data.family2_name,
    startDate: new Date(data.start_date),
  };
}

export async function updateFamilyNames(_prevState: unknown, formData: FormData) {
  const { supabase } = await requireAuth();

  const family1Name = String(formData.get("family1Name") ?? "").trim();
  const family2Name = String(formData.get("family2Name") ?? "").trim();

  if (!family1Name || !family2Name) {
    return { error: "Both family names are required." };
  }

  const { error } = await supabase
    .from("settings")
    .update({ family1_name: family1Name, family2_name: family2Name, updated_at: new Date().toISOString() })
    .eq("id", "settings");

  if (error) return { error: error.message };

  revalidatePath("/dashboard");
  revalidatePath("/settings");
  return { success: true };
}
