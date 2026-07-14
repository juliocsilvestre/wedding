import { logout, saveWeddingContentAction } from "@/app/(admin)/admin/actions";
import { EditorForm } from "@/components/admin/editor-form";
import { BrandHeader } from "@/components/ui/brand-header";
import { listAccessLinks } from "@/lib/access/links";
import { getWeddingContent } from "@/lib/wedding/queries";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const [content, links] = await Promise.all([getWeddingContent(), listAccessLinks()]);

  return (
    <main className="shell">
      <BrandHeader compact />
      <section className="card">
        <div className="admin-header">
          <h2>Painel do casamento</h2>
          <form action={logout}>
            <button type="submit" className="admin-button admin-button--ghost">
              Sair
            </button>
          </form>
        </div>
        <EditorForm
          initialContent={content}
          initialLinks={links}
          saveAction={saveWeddingContentAction}
        />
      </section>
    </main>
  );
}
