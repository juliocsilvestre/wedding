"use client";

import { useState } from "react";

import type { AdminPdfModule } from "@/lib/access/admin-projection";
import { getAdminPdfFilename } from "@/lib/access/admin-projection";
import type { WeddingContent } from "@/lib/wedding/types";

type ExportPdfButtonProps = {
  module: AdminPdfModule;
  content: WeddingContent;
  label?: string;
};

export function ExportPdfButton({
  module,
  content,
  label = "Exportar PDF",
}: ExportPdfButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleExport() {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/admin/pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ module, content }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        setError(data?.error ?? "Não foi possível gerar o PDF.");
        return;
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = getAdminPdfFilename(content, module);
      anchor.click();
      URL.revokeObjectURL(url);
    } catch {
      setError("Erro ao gerar o PDF.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="export-pdf">
      <button
        type="button"
        className="admin-button admin-button--ghost admin-button--sm"
        disabled={loading}
        onClick={handleExport}
      >
        {loading ? "Gerando..." : label}
      </button>
      {error && <span className="form-message form-message--error">{error}</span>}
    </div>
  );
}
