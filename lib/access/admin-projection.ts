import { projectContent } from "@/lib/access/projection";
import type { AccessProjection } from "@/lib/access/types";
import type { WeddingContent } from "@/lib/wedding/types";

export type AdminPdfModule =
  | "cronograma"
  | "igreja"
  | "dj"
  | "band1"
  | "band2"
  | "cerimonial"
  | "contatos";

export const ADMIN_PDF_LABELS: Record<AdminPdfModule, string> = {
  cronograma: "Cronograma",
  igreja: "Igreja",
  dj: "DJ",
  band1: "Banda 1",
  band2: "Banda 2",
  cerimonial: "Cerimonial",
  contatos: "Contatos",
};

export function projectAdminModule(
  content: WeddingContent,
  module: AdminPdfModule,
): AccessProjection {
  if (module === "cronograma") {
    return {
      role: "ceremonial",
      couple: content.couple,
      timeline: content.timeline,
      contacts: [],
    };
  }

  if (module === "contatos") {
    return {
      role: "ceremonial",
      couple: content.couple,
      timeline: [],
      contacts: content.contacts,
    };
  }

  if (module === "cerimonial") {
    return projectContent(content, "ceremonial");
  }

  if (module === "igreja") {
    return projectContent(content, "churchBand");
  }

  return projectContent(content, module);
}

export function getAdminPdfFilename(
  content: WeddingContent,
  module: AdminPdfModule,
): string {
  const slug = content.couple.names.toLowerCase().replace(/\s+/g, "-").replace(/&/g, "e");
  const moduleLabel =
    module === "dj" || module === "band1" || module === "band2" || module === "igreja"
      ? (content.vendors[
          module === "igreja"
            ? "churchBand"
            : module
        ]?.name || ADMIN_PDF_LABELS[module])
          .toLowerCase()
          .replace(/\s+/g, "-")
      : ADMIN_PDF_LABELS[module].toLowerCase();

  return `casamento-${slug}-${moduleLabel}.pdf`;
}
