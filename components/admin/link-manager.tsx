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

export function LinkManager({ initialLinks }: LinkManagerProps) {
  const [links, setLinks] = useState(initialLinks);
  const [message, setMessage] = useState<string | null>(null);

  async function handleCreate(role: AccessRole) {
    const result = await createAccessLinkAction(role);
    if (!result.ok) {
      setMessage(result.error);
      return;
    }

    setLinks((current) => [
      {
        id: result.id,
        role,
        createdAt: new Date().toISOString(),
        revokedAt: null,
      },
      ...current,
    ]);
    setMessage(`Link criado: ${result.url}`);
  }

  async function handleRevoke(id: string) {
    const result = await revokeAccessLinkAction(id);
    if (!result.ok) {
      setMessage(result.error);
      return;
    }

    setLinks((current) =>
      current.map((link) =>
        link.id === id ? { ...link, revokedAt: new Date().toISOString() } : link,
      ),
    );
    setMessage("Link revogado.");
  }

  return (
    <section className="admin-section">
      <h3>Links privados</h3>
      <p className="admin-hint">
        Gere um link exclusivo para cada função. Links revogados deixam de funcionar imediatamente.
      </p>

      <div className="admin-link-actions">
        {(Object.keys(ROLE_LABELS) as AccessRole[]).map((role) => (
          <button
            key={role}
            type="button"
            className="admin-button admin-button--ghost"
            onClick={() => handleCreate(role)}
          >
            Gerar link — {ROLE_LABELS[role]}
          </button>
        ))}
      </div>

      <ul className="admin-link-list">
        {links.map((link) => (
          <li key={link.id}>
            <strong>{ROLE_LABELS[link.role]}</strong>
            <span>{link.revokedAt ? "Revogado" : "Ativo"}</span>
            {!link.revokedAt && (
              <button
                type="button"
                className="admin-button admin-button--ghost"
                onClick={() => handleRevoke(link.id)}
              >
                Revogar
              </button>
            )}
          </li>
        ))}
      </ul>

      <p className="form-error" role="status" aria-live="polite">
        {message ?? ""}
      </p>
    </section>
  );
}
