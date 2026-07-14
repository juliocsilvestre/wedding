import { BrandHeader } from "@/components/ui/brand-header";

export default function HomePage() {
  return (
    <main className="shell">
      <BrandHeader />
      <section className="card">
        <h2>Organização do casamento</h2>
        <p>Use o link privado recebido para consultar as informações do evento.</p>
      </section>
    </main>
  );
}
