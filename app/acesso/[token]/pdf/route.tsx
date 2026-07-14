import { notFound } from "next/navigation";
import { renderToBuffer } from "@react-pdf/renderer";

import { projectContent } from "@/lib/access/projection";
import { resolveAccessToken } from "@/lib/access/tokens";
import { AccessDocument } from "@/lib/pdf/access-document";

export const runtime = "nodejs";

const ROLE_FILENAMES: Record<string, string> = {
  ceremonial: "cerimonial",
  churchBand: "banda-igreja",
  dj: "dj",
  band1: "banda-1",
  band2: "banda-2",
};

type PdfRouteProps = {
  params: Promise<{ token: string }>;
};

export async function GET(_request: Request, { params }: PdfRouteProps) {
  const { token } = await params;
  const resolved = await resolveAccessToken(token);

  if (!resolved) {
    notFound();
  }

  const projection = projectContent(resolved.content, resolved.role);
  const buffer = await renderToBuffer(
    <AccessDocument projection={projection} generatedAt={new Date()} />,
  );

  const filename = `casamento-thaiany-julio-${ROLE_FILENAMES[projection.role] ?? projection.role}`;

  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}.pdf"`,
      "Cache-Control": "private, no-store",
    },
  });
}
