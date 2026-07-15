import type { ReactNode } from "react";

import { ExportPdfButton } from "@/components/admin/export-pdf-button";
import type { AdminPdfModule } from "@/lib/access/admin-projection";
import type { WeddingContent } from "@/lib/wedding/types";

type ModuleToolbarProps = {
  title?: string;
  subtitle?: string;
  module: AdminPdfModule;
  content: WeddingContent;
  titleSlot?: ReactNode;
};

export function ModuleToolbar({
  title,
  subtitle,
  module,
  content,
  titleSlot,
}: ModuleToolbarProps) {
  return (
    <div className="module-toolbar">
      <div className="module-toolbar__intro">
        {titleSlot ?? (
          <>
            {title && <h3 className="section-title">{title}</h3>}
            {subtitle && <p className="section-subtitle">{subtitle}</p>}
          </>
        )}
      </div>
      <ExportPdfButton module={module} content={content} />
    </div>
  );
}
