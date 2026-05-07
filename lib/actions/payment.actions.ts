"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/infra/supabase-server";
import { uploadPaymentAttachment, deletePaymentAttachment } from "@/lib/infra/storage";
import type { FamilyId, Payment } from "@/lib/domain/types";

async function requireAuth() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");
  return { supabase, user };
}

export async function getAllPayments(): Promise<Payment[]> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("payments")
    .select("*")
    .order("payment_date", { ascending: false });

  if (error || !data) return [];

  return data.map(rowToPayment);
}

export async function getPaymentsByLine(lineId: string): Promise<Payment[]> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("payments")
    .select("*")
    .eq("payment_line_id", lineId)
    .order("payment_date", { ascending: false });

  if (error || !data) return [];
  return data.map(rowToPayment);
}

export async function addPayment(_prevState: unknown, formData: FormData) {
  const { supabase, user } = await requireAuth();

  const paymentLineId = String(formData.get("paymentLineId") ?? "").trim();
  const familyId = String(formData.get("familyId") ?? "").trim() as FamilyId;
  const rawAmount = String(formData.get("amount") ?? "");
  const paymentDate = String(formData.get("paymentDate") ?? "").trim();
  const notes = String(formData.get("notes") ?? "").trim() || undefined;
  const file = formData.get("attachment") as File | null;

  if (!paymentLineId) return { error: "La línea de pago es requerida." };
  if (!["1", "2"].includes(familyId)) return { error: "Familia inválida." };

  const amount = Math.round(parseFloat(rawAmount.replace(/\./g, "").replace(/,/g, ".")));
  if (isNaN(amount) || amount <= 0) return { error: "El monto debe ser un número entero positivo en pesos chilenos." };
  if (!paymentDate) return { error: "La fecha de pago es requerida." };

  // Insert without attachment first to get the ID
  const { data: inserted, error: insertError } = await supabase
    .from("payments")
    .insert({
      payment_line_id: paymentLineId,
      family_id: familyId,
      amount,
      payment_date: paymentDate,
      notes,
      created_by: user.id,
    })
    .select("id")
    .single();

  if (insertError || !inserted) return { error: insertError?.message ?? "Insert failed." };

  // Upload attachment if provided
  if (file && file.size > 0) {
    if (file.size > 5 * 1024 * 1024) {
      return { error: "Attachment must be under 5 MB." };
    }

    try {
      const attachmentUrl = await uploadPaymentAttachment(file, inserted.id);
      await supabase
        .from("payments")
        .update({ attachment_url: attachmentUrl })
        .eq("id", inserted.id);
    } catch {
      // Payment saved, but attachment failed — non-fatal
    }
  }

  revalidatePath("/dashboard");
  return { success: true, id: inserted.id };
}

export async function deletePayment(id: string) {
  const { supabase } = await requireAuth();

  // Fetch attachment URL before deleting
  const { data: payment } = await supabase
    .from("payments")
    .select("attachment_url")
    .eq("id", id)
    .single();

  const { error } = await supabase.from("payments").delete().eq("id", id);
  if (error) return { error: error.message };

  // Clean up storage
  if (payment?.attachment_url) {
    try {
      await deletePaymentAttachment(payment.attachment_url);
    } catch {
      // Storage cleanup failed — non-fatal, payment already deleted
    }
  }

  revalidatePath("/dashboard");
  return { success: true };
}

function rowToPayment(row: Record<string, unknown>): Payment {
  return {
    id: String(row.id) as Payment["id"],
    paymentLineId: String(row.payment_line_id) as Payment["paymentLineId"],
    familyId: String(row.family_id) as FamilyId,
    amount: Number(row.amount),
    paymentDate: new Date(String(row.payment_date)),
    notes: row.notes ? String(row.notes) : undefined,
    attachmentUrl: row.attachment_url ? String(row.attachment_url) : undefined,
    createdBy: String(row.created_by),
    createdAt: new Date(String(row.created_at)),
  };
}
