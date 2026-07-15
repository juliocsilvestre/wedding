import "server-only";

import { revalidatePath } from "next/cache";
import { ZodError } from "zod";

import { isDevPreview } from "@/lib/supabase/config";
import { createServerClient } from "@/lib/supabase/server";
import { EMPTY_WEDDING_CONTENT, WEDDING_SLUG } from "@/lib/wedding/constants";
import { weddingContentSchema } from "@/lib/wedding/schema";
import type { WeddingContent } from "@/lib/wedding/types";

export { WEDDING_SLUG };

export async function getWeddingContent(): Promise<WeddingContent> {
  if (isDevPreview()) {
    return EMPTY_WEDDING_CONTENT;
  }

  const supabase = await createServerClient();
  const { data: wedding, error: weddingError } = await supabase
    .from("weddings")
    .select("id")
    .eq("slug", WEDDING_SLUG)
    .maybeSingle();

  if (weddingError || !wedding) {
    return EMPTY_WEDDING_CONTENT;
  }

  const { data, error } = await supabase
    .from("wedding_content")
    .select("content")
    .eq("wedding_id", wedding.id)
    .maybeSingle();

  if (error || !data) {
    return EMPTY_WEDDING_CONTENT;
  }

  return weddingContentSchema.parse(data.content);
}

export async function saveWeddingContent(
  input: unknown,
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    if (isDevPreview()) {
      return {
        ok: false,
        error: "Modo visualização local: configure o Supabase para salvar dados.",
      };
    }

    const parsed = weddingContentSchema.parse(input);
    const supabase = await createServerClient();

    const { data: wedding, error: weddingError } = await supabase
      .from("weddings")
      .select("id")
      .eq("slug", WEDDING_SLUG)
      .maybeSingle();

    if (weddingError || !wedding) {
      return { ok: false, error: "Casamento não encontrado." };
    }

    const { error } = await supabase
      .from("wedding_content")
      .update({
        content: parsed,
        updated_at: new Date().toISOString(),
      })
      .eq("wedding_id", wedding.id);

    if (error) {
      return { ok: false, error: "Falha ao salvar. Tente novamente." };
    }

    revalidatePath("/admin");
    revalidatePath("/acesso/[token]", "page");

    return { ok: true };
  } catch (error) {
    if (error instanceof ZodError) {
      return { ok: false, error: error.issues[0]?.message ?? "Dados inválidos. Revise os campos." };
    }

    const message =
      error instanceof Error ? error.message : "Dados inválidos. Revise os campos.";
    return { ok: false, error: message };
  }
}
