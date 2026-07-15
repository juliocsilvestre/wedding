import { logout, saveWeddingContentAction } from "@/app/(admin)/admin/actions";
import { EditorForm } from "@/components/admin/editor-form";
import { BrandHeader } from "@/components/ui/brand-header";
import { PageShell } from "@/components/ui/page-shell";
import { listAccessLinks } from "@/lib/access/links";
import { isDevPreview } from "@/lib/supabase/config";
import { getWeddingContent } from "@/lib/wedding/queries";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const [content, links] = await Promise.all([getWeddingContent(), listAccessLinks()]);

  return (
    <PageShell width="wide" className="page--admin">
      <BrandHeader compact eyebrow="Organização" subtitle="Painel do casal" />
      <section className="card admin-card">
        <div className="admin-header">
          <div>
            <h2>Planejamento</h2>
            <p className="section-subtitle">Cronograma, equipe, cerimonial e links privados</p>
          </div>
          {!isDevPreview() && (
            <form action={logout}>
              <button type="submit" className="admin-button admin-button--ghost">
                Sair
              </button>
            </form>
          )}
        </div>
        {isDevPreview() && (
          <p className="admin-hint admin-hint--muted">
            Modo local — configure o Supabase para salvar dados e gerar links em produção.
          </p>
        )}
        <EditorForm
          initialContent={content}
          initialLinks={links}
          saveAction={saveWeddingContentAction}
        />
      </section>
    </PageShell>
  );
}
