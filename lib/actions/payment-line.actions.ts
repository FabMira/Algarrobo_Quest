"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/infra/supabase-server";
import type { PaymentLine } from "@/lib/domain/types";

async function requireAuth() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");
  return { supabase, user };
}

export async function getPaymentLines(): Promise<PaymentLine[]> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("payment_lines")
    .select("*")
    .order("created_at", { ascending: true });

  if (error || !data) return [];

  return data.map((row) => ({
    id: row.id as PaymentLine["id"],
    name: row.name,
    targetAmount: Number(row.target_amount),
    createdAt: new Date(row.created_at),
  }));
}

export async function createPaymentLine(_prevState: unknown, formData: FormData) {
  const { supabase } = await requireAuth();

  const name = String(formData.get("name") ?? "").trim();
  const rawAmount = String(formData.get("targetAmount") ?? "");
  const targetAmount = Math.round(parseFloat(rawAmount.replace(/\./g, "").replace(/,/g, ".")));

  if (!name) return { error: "El nombre de la línea es requerido." };
  if (isNaN(targetAmount) || targetAmount <= 0) {
    return { error: "La meta debe ser un número entero positivo en pesos chilenos." };
  }

  const { error } = await supabase
    .from("payment_lines")
    .insert({ name, target_amount: targetAmount });

  if (error) return { error: error.message };

  revalidatePath("/dashboard");
  revalidatePath("/settings");
  return { success: true };
}

export async function deletePaymentLine(id: string) {
  const { supabase } = await requireAuth();

  const { error } = await supabase
    .from("payment_lines")
    .delete()
    .eq("id", id);

  if (error) return { error: error.message };

  revalidatePath("/dashboard");
  revalidatePath("/settings");
  return { success: true };
}
