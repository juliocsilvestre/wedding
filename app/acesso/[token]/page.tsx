import { notFound } from "next/navigation";

import { AccessView } from "@/components/public/access-view";
import { PageShell } from "@/components/ui/page-shell";
import { projectContent } from "@/lib/access/projection";
import { resolveAccessToken } from "@/lib/access/tokens";

export const dynamic = "force-dynamic";

type AccessPageProps = {
  params: Promise<{ token: string }>;
};

export default async function AccessPage({ params }: AccessPageProps) {
  const { token } = await params;
  const resolved = await resolveAccessToken(token);

  if (!resolved) {
    notFound();
  }

  const projection = projectContent(resolved.content, resolved.role);

  return (
    <PageShell width="wide" className="page--access">
      <AccessView projection={projection} token={token} />
    </PageShell>
  );
}
