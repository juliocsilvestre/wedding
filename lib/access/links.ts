import "server-only";

import { isDevPreview } from "@/lib/supabase/config";
import { createServerClient } from "@/lib/supabase/server";
import { WEDDING_SLUG } from "@/lib/wedding/constants";
import type { AccessRole } from "@/lib/wedding/types";

export type AccessLinkRecord = {
  id: string;
  role: AccessRole;
  createdAt: string;
  revokedAt: string | null;
};

export async function listAccessLinks(): Promise<AccessLinkRecord[]> {
  if (isDevPreview()) {
    return [];
  }

  const supabase = await createServerClient();

  const { data: wedding } = await supabase
    .from("weddings")
    .select("id")
    .eq("slug", WEDDING_SLUG)
    .maybeSingle();

  if (!wedding) {
    return [];
  }

  const { data } = await supabase
    .from("access_links")
    .select("id, role, created_at, revoked_at")
    .eq("wedding_id", wedding.id)
    .order("created_at", { ascending: false });

  return (
    data?.map((row) => ({
      id: row.id,
      role: row.role as AccessRole,
      createdAt: row.created_at,
      revokedAt: row.revoked_at,
    })) ?? []
  );
}
