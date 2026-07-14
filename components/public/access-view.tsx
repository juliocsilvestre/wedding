import { CeremonialView } from "@/components/public/ceremonial-view";
import { Timeline } from "@/components/public/timeline";
import type { AccessProjection } from "@/lib/access/types";

const ROLE_LABELS: Record<AccessProjection["role"], string> = {
  ceremonial: "Cerimonialista",
  churchBand: "Banda da Igreja",
  dj: "DJ da Casa",
  band1: "1ª Banda",
  band2: "2ª Banda",
};

function MusicList({
  title,
  music,
}: {
  title: string;
  music: Array<{ id: string; moment: string; title: string; artist: string; url: string; notes: string }>;
}) {
  const visible = music.filter((item) => item.moment || item.title || item.artist);

  if (visible.length === 0) return null;

  return (
    <section className="public-section">
      <h2>{title}</h2>
      <ul className="music-list">
        {visible.map((item) => (
          <li key={item.id}>
            <strong>{item.moment}</strong>
            <p>
              {item.title}
              {item.artist ? ` — ${item.artist}` : ""}
            </p>
            {item.url && (
              <a href={item.url} target="_blank" rel="noreferrer">
                Ouvir referência
              </a>
            )}
            {item.notes && <p className="public-note">{item.notes}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function AccessView({
  projection,
  token,
}: {
  projection: AccessProjection;
  token: string;
}) {
  return (
    <div className="public-view">
      <header className="public-header">
        <p className="brand__eyebrow">{ROLE_LABELS[projection.role]}</p>
        <h1>{projection.couple.names}</h1>
        <p>{new Date(projection.couple.weddingDate).toLocaleDateString("pt-BR")}</p>
        <a className="admin-button" href={`/acesso/${token}/pdf`}>
          Baixar PDF
        </a>
      </header>

      <Timeline items={projection.timeline} />

      {projection.church && (
        <MusicList title="Cerimônia — Igreja" music={projection.church.music} />
      )}

      {projection.vendor && (
        <>
          <section className="public-section">
            <h2>{projection.vendor.name}</h2>
            {projection.vendor.contactName && <p>Contato: {projection.vendor.contactName}</p>}
            {projection.vendor.contactPhone && <p>Telefone: {projection.vendor.contactPhone}</p>}
            {projection.vendor.instructions && (
              <p className="public-note">{projection.vendor.instructions}</p>
            )}
          </section>
          <Timeline items={projection.vendor.schedule} />
          <MusicList title="Repertório" music={projection.vendor.music} />
        </>
      )}

      {projection.ceremonial && (
        <CeremonialView profile={projection.ceremonial} timeline={projection.timeline} />
      )}

      {projection.contacts.length > 0 && (
        <section className="public-section">
          <h2>Contatos úteis</h2>
          <ul className="contact-list">
            {projection.contacts.map((contact) => (
              <li key={contact.id}>
                <strong>{contact.role}</strong>
                <p>
                  {contact.name}
                  {contact.phone ? ` · ${contact.phone}` : ""}
                  {contact.email ? ` · ${contact.email}` : ""}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
