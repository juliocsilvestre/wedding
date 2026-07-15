"use client";

import { useMemo, useState } from "react";

import { ModuleEditor } from "@/components/admin/module-editor";
import { getWeddingProgress } from "@/lib/wedding/progress";
import type { AccessLinkRecord } from "@/lib/access/links";
import type { WeddingContent } from "@/lib/wedding/types";

export type SaveAction = (
  input: unknown,
) => Promise<{ ok: true } | { ok: false; error: string }>;

type EditorFormProps = {
  initialContent: WeddingContent;
  initialLinks: AccessLinkRecord[];
  saveAction: SaveAction;
};

const TABS = [
  { id: "resumo", label: "Resumo" },
  { id: "cronograma", label: "Cronograma" },
  { id: "igreja", label: "Igreja", vendorKey: "churchBand" as const },
  { id: "dj", label: "DJ", vendorKey: "dj" as const },
  { id: "band1", label: "Banda 1", vendorKey: "band1" as const },
  { id: "band2", label: "Banda 2", vendorKey: "band2" as const },
  { id: "cerimonial", label: "Cerimonial" },
  { id: "contatos", label: "Contatos" },
  { id: "links", label: "Links" },
] as const;

function getTabLabel(
  tab: (typeof TABS)[number],
  content: WeddingContent,
): string {
  if ("vendorKey" in tab && tab.vendorKey) {
    const name = content.vendors[tab.vendorKey]?.name?.trim();
    if (name) {
      return name;
    }
  }

  return tab.label;
}

export function EditorForm({
  initialContent,
  initialLinks,
  saveAction,
}: EditorFormProps) {
  const [content, setContent] = useState(initialContent);
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]["id"]>("resumo");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const progress = useMemo(() => getWeddingProgress(content), [content]);

  async function handleSave() {
    setIsSaving(true);
    setError(null);
    setSuccess(null);

    const result = await saveAction(content);

    setIsSaving(false);

    if (!result.ok) {
      setError(result.error);
      return;
    }

    setSuccess("Alterações salvas com sucesso.");
  }

  return (
    <div className="admin-panel">
      <nav className="admin-tabs" aria-label="Módulos do casamento">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={activeTab === tab.id ? "admin-tab admin-tab--active" : "admin-tab"}
            onClick={() => setActiveTab(tab.id)}
          >
            {getTabLabel(tab, content)}
          </button>
        ))}
      </nav>

      {activeTab === "resumo" && (
        <section className="admin-section">
          <h2 className="section-title">Visão geral</h2>
          <p className="section-subtitle">Resumo do planejamento do casamento</p>
          <div className="admin-stats">
            <div className="admin-stat">
              <strong>{progress.timeline}</strong>
              <span>Pontos no cronograma</span>
            </div>
            <div className="admin-stat">
              <strong>{progress.churchSongs}</strong>
              <span>Músicas da igreja</span>
            </div>
            <div className="admin-stat">
              <strong>{progress.djSongs}</strong>
              <span>Músicas do DJ</span>
            </div>
            <div className="admin-stat">
              <strong>{progress.band1Songs + progress.band2Songs}</strong>
              <span>Músicas das bandas</span>
            </div>
            <div className="admin-stat">
              <strong>{progress.ceremonialPending}</strong>
              <span>Pendências cerimonial</span>
            </div>
          </div>
        </section>
      )}

      <ModuleEditor
        activeTab={activeTab}
        content={content}
        initialLinks={initialLinks}
        onChange={setContent}
      />

      <div className="admin-actions">
        <button type="button" className="admin-button" disabled={isSaving} onClick={handleSave}>
          {isSaving ? "Salvando..." : "Salvar alterações"}
        </button>
        <p
          className={`form-message ${error ? "form-message--error" : success ? "form-message--success" : ""}`}
          role="alert"
          aria-live="polite"
        >
          {error ?? success ?? ""}
        </p>
      </div>
    </div>
  );
}
