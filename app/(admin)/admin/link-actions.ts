"use server";

import { revalidatePath } from "next/cache";

import {
  buildAccessUrl,
  generateToken,
  hashToken,
} from "@/lib/access/token-utils";
import { createServerClient } from "@/lib/supabase/server";
import { WEDDING_SLUG } from "@/lib/wedding/constants";
import type { AccessRole } from "@/lib/wedding/types";

type ActionResult = { ok: true } | { ok: false; error: string };

async function getWeddingId(): Promise<string | null> {
  const supabase = await createServerClient();
  const { data } = await supabase
    .from("weddings")
    .select("id")
    .eq("slug", WEDDING_SLUG)
    .maybeSingle();
  return data?.id ?? null;
}

export async function createAccessLinkAction(
  role: AccessRole,
): Promise<{ ok: true; url: string; id: string } | { ok: false; error: string }> {
  const supabase = await createServerClient();
  const weddingId = await getWeddingId();

  if (!weddingId) {
    return { ok: false, error: "Casamento não encontrado." };
  }

  const token = generateToken();
  const { data, error } = await supabase
    .from("access_links")
    .insert({
      wedding_id: weddingId,
      role,
      token_hash: hashToken(token),
    })
    .select("id")
    .single();

  if (error || !data) {
    return { ok: false, error: "Não foi possível criar o link." };
  }

  revalidatePath("/admin");

  return { ok: true, url: buildAccessUrl(token), id: data.id };
}

export async function revokeAccessLinkAction(id: string): Promise<ActionResult> {
  const supabase = await createServerClient();
  const { error } = await supabase
    .from("access_links")
    .update({ revoked_at: new Date().toISOString() })
    .eq("id", id);

  if (error) {
    return { ok: false, error: "Não foi possível revogar o link." };
  }

  revalidatePath("/admin");
  revalidatePath("/acesso/[token]", "page");

  return { ok: true };
}
