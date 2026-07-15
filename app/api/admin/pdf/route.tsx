import { renderToBuffer } from "@react-pdf/renderer";
import { NextResponse } from "next/server";
import { ZodError } from "zod";

import {
  projectAdminModule,
  type AdminPdfModule,
} from "@/lib/access/admin-projection";
import { getAdminPdfFilename } from "@/lib/access/admin-projection";
import { AccessDocument } from "@/lib/pdf/access-document";
import { isDevPreview } from "@/lib/supabase/config";
import { createServerClient } from "@/lib/supabase/server";
import { weddingContentSchema } from "@/lib/wedding/schema";

export const runtime = "nodejs";

const MODULES: AdminPdfModule[] = [
  "cronograma",
  "igreja",
  "dj",
  "band1",
  "band2",
  "cerimonial",
  "contatos",
];

async function canExportAdminPdf(): Promise<boolean> {
  if (isDevPreview()) {
    return true;
  }

  try {
    const supabase = await createServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return false;
    }

    const { data } = await supabase
      .from("wedding_admins")
      .select("user_id")
      .eq("user_id", user.id)
      .maybeSingle();

    return Boolean(data);
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!(await canExportAdminPdf())) {
    return NextResponse.json({ error: "Acesso não autorizado." }, { status: 401 });
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Corpo da requisição inválido." }, { status: 400 });
  }

  const module = (body as { module?: string }).module;
  const contentInput = (body as { content?: unknown }).content;

  if (!module || !MODULES.includes(module as AdminPdfModule)) {
    return NextResponse.json({ error: "Módulo inválido." }, { status: 400 });
  }

  let content;

  try {
    content = weddingContentSchema.parse(contentInput);
  } catch (error) {
    const message =
      error instanceof ZodError
        ? error.issues[0]?.message ?? "Conteúdo inválido para exportação."
        : "Conteúdo inválido para exportação.";

    return NextResponse.json({ error: message }, { status: 400 });
  }

  const projection = projectAdminModule(content, module as AdminPdfModule);
  const buffer = await renderToBuffer(
    <AccessDocument projection={projection} generatedAt={new Date()} />,
  );

  const filename = getAdminPdfFilename(content, module as AdminPdfModule);

  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
