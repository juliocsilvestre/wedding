import { redirect } from "next/navigation";

import { createServerClient } from "@/lib/supabase/server";
import { saveWeddingContent as persistWeddingContent } from "@/lib/wedding/queries";

export async function logout(): Promise<void> {
  "use server";

  const supabase = await createServerClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function saveWeddingContentAction(
  input: unknown,
): Promise<{ ok: true } | { ok: false; error: string }> {
  "use server";

  return persistWeddingContent(input);
}
