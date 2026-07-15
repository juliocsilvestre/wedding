"use client";

import { useState } from "react";

import {
  createAccessLinkAction,
  revokeAccessLinkAction,
} from "@/app/(admin)/admin/link-actions";
import type { AccessLinkRecord } from "@/lib/access/links";
import type { AccessRole } from "@/lib/wedding/types";

const ROLE_LABELS: Record<AccessRole, string> = {
  ceremonial: "Cerimonialista",
  churchBand: "Banda da Igreja",
  dj: "DJ",
  band1: "Banda 1",
  band2: "Banda 2",
};

type LinkManagerProps = {
  initialLinks: AccessLinkRecord[];
};

type LinkWithUrl = AccessLinkRecord & { url?: string };

export function LinkManager({ initialLinks }: LinkManagerProps) {
  const [links, setLinks] = useState<LinkWithUrl[]>(initialLinks);
  const [message, setMessage] = useState<{ text: string; type: "error" | "success" } | null>(
    null,
  );
  const [loadingRole, setLoadingRole] = useState<AccessRole | null>(null);
  const devPreview =
    typeof window !== "undefined" &&
    !process.env.NEXT_PUBLIC_SUPABASE_URL;

  async function handleCreate(role: AccessRole) {
    setLoadingRole(role);
    setMessage(null);

    const result = await createAccessLinkAction(role);
    setLoadingRole(null);

    if (!result.ok) {
      setMessage({ text: result.error, type: "error" });
      return;
    }

    setLinks((current) => [
      {
        id: result.id,
        role,
        createdAt: new Date().toISOString(),
        revokedAt: null,
        url: result.url,
      },
      ...current,
    ]);
    setMessage({ text: "Link criado com sucesso.", type: "success" });
  }

  async function handleRevoke(id: string) {
    const result = await revokeAccessLinkAction(id);
    if (!result.ok) {
      setMessage({ text: result.error, type: "error" });
      return;
    }

    setLinks((current) =>
      current.map((link) =>
        link.id === id ? { ...link, revokedAt: new Date().toISOString(), url: undefined } : link,
      ),
    );
    setMessage({ text: "Link revogado.", type: "success" });
  }

  async function copyUrl(url: string) {
    await navigator.clipboard.writeText(url);
    setMessage({ text: "Link copiado.", type: "success" });
  }

  return (
    <section className="admin-section">
      <h3 className="section-title">Links privados</h3>
      <p className="section-subtitle">
        Um endereço exclusivo para cada função. Compartilhe apenas com quem precisa.
      </p>

      {devPreview && (
        <p className="admin-hint">
          Modo visualização: configure o Supabase em `.env.local` para gerar links reais.
        </p>
      )}

      <div className="link-generate-grid">
        {(Object.keys(ROLE_LABELS) as AccessRole[]).map((role) => (
          <button
            key={role}
            type="button"
            className="admin-button admin-button--ghost"
            disabled={loadingRole !== null}
            onClick={() => handleCreate(role)}
          >
            {loadingRole === role ? "Gerando..." : ROLE_LABELS[role]}
          </button>
        ))}
      </div>

      {links.length > 0 && (
        <div className="link-grid">
          {links.map((link) => (
            <div key={link.id} className="link-card">
              <span className="link-card__role">{ROLE_LABELS[link.role]}</span>
              <span
                className={
                  link.revokedAt
                    ? "link-card__status"
                    : "link-card__status link-card__status--active"
                }
              >
                {link.revokedAt ? "Revogado" : "Ativo"}
              </span>
              {link.url && !link.revokedAt && (
                <>
                  <code className="link-card__url">{link.url}</code>
                  <button
                    type="button"
                    className="admin-button admin-button--sm admin-button--ghost"
                    onClick={() => copyUrl(link.url!)}
                  >
                    Copiar
                  </button>
                </>
              )}
              {!link.revokedAt && (
                <button
                  type="button"
                  className="admin-button admin-button--sm admin-button--ghost"
                  onClick={() => handleRevoke(link.id)}
                >
                  Revogar
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {message && (
        <p
          className={`form-message form-message--${message.type}`}
          role="status"
          aria-live="polite"
        >
          {message.text}
        </p>
      )}
    </section>
  );
}
