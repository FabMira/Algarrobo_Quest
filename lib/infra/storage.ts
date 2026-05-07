import { createSupabaseServerClient } from "./supabase-server";

const BUCKET = "attachments";

export async function uploadPaymentAttachment(
  file: File,
  paymentId: string
): Promise<string> {
  const supabase = await createSupabaseServerClient();
  const ext = file.name.split(".").pop() ?? "bin";
  const path = `payments/${paymentId}.${ext}`;

  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(path, file, { upsert: true });

  if (error) throw new Error(`Upload failed: ${error.message}`);

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
  return data.publicUrl;
}

export async function deletePaymentAttachment(path: string): Promise<void> {
  const supabase = await createSupabaseServerClient();
  // Extract just the path after the bucket name from a public URL
  const storagePrefix = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${BUCKET}/`;
  const filePath = path.startsWith(storagePrefix)
    ? path.slice(storagePrefix.length)
    : path;

  const { error } = await supabase.storage.from(BUCKET).remove([filePath]);
  if (error) throw new Error(`Delete failed: ${error.message}`);
}
