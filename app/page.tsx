import { CalendarHeart, MapPin, Sparkles } from "lucide-react";

import { BrandHeader } from "@/components/ui/brand-header";
import { PageShell } from "@/components/ui/page-shell";
import { EMPTY_WEDDING_CONTENT } from "@/lib/wedding/constants";
import { formatWeddingDate } from "@/lib/wedding/format-date";

export default function HomePage() {
  const { couple } = EMPTY_WEDDING_CONTENT;

  return (
    <PageShell>
      <div className="home-hero">
        <BrandHeader centered eyebrow="Save the date" subtitle={formatWeddingDate(couple.weddingDate)} />
        <p className="home-hero__lead">
          Informações operacionais do casamento — cronograma, repertório e orientações para a equipe.
        </p>
      </div>

      <section className="home-grid">
        <article className="home-card">
          <CalendarHeart className="home-card__icon" aria-hidden="true" strokeWidth={1.5} />
          <h2>Data</h2>
          <p>{formatWeddingDate(couple.weddingDate)}</p>
        </article>
        <article className="home-card">
          <MapPin className="home-card__icon" aria-hidden="true" strokeWidth={1.5} />
          <h2>Cerimônia</h2>
          <p>{couple.church}</p>
        </article>
        <article className="home-card">
          <Sparkles className="home-card__icon" aria-hidden="true" strokeWidth={1.5} />
          <h2>Recepção</h2>
          <p>{couple.reception}</p>
        </article>
      </section>

      <section className="home-note card card--soft">
        <h2>Acesso da equipe</h2>
        <p>
          Cerimonialista, bandas e DJ recebem um link privado personalizado. Se você faz parte da
          equipe, use o endereço enviado por Thaiany e Julio.
        </p>
      </section>
    </PageShell>
  );
}
