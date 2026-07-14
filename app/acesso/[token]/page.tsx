import { notFound } from "next/navigation";

import { projectContent } from "@/lib/access/projection";
import { resolveAccessToken } from "@/lib/access/tokens";
import { AccessView } from "@/components/public/access-view";
import { BrandHeader } from "@/components/ui/brand-header";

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
    <main className="shell">
      <BrandHeader compact />
      <section className="card">
        <AccessView projection={projection} token={token} />
      </section>
    </main>
  );
}
