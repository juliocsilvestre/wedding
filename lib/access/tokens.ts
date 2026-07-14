import "server-only";

import { createAdminClient } from "@/lib/supabase/admin";
import { weddingContentSchema } from "@/lib/wedding/schema";
import { hashToken } from "@/lib/access/token-utils";
import type { ResolvedAccess } from "@/lib/access/types";
import type { AccessRole } from "@/lib/wedding/types";

export async function resolveAccessToken(token: string): Promise<ResolvedAccess | null> {
  const supabase = createAdminClient();
  const tokenHash = hashToken(token);

  const { data: link, error } = await supabase
    .from("access_links")
    .select("role, revoked_at, wedding_id")
    .eq("token_hash", tokenHash)
    .maybeSingle();

  if (error || !link || link.revoked_at) {
    return null;
  }

  const { data: contentRow, error: contentError } = await supabase
    .from("wedding_content")
    .select("content")
    .eq("wedding_id", link.wedding_id)
    .maybeSingle();

  if (contentError || !contentRow) {
    return null;
  }

  return {
    role: link.role as AccessRole,
    content: weddingContentSchema.parse(contentRow.content),
  };
}
