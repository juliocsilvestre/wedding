import { Download, ExternalLink, Music2 } from "lucide-react";

import { CeremonialView } from "@/components/public/ceremonial-view";
import { Timeline } from "@/components/public/timeline";
import { BrandHeader } from "@/components/ui/brand-header";
import type { AccessProjection } from "@/lib/access/types";
import { formatWeddingDate } from "@/lib/wedding/format-date";

const ROLE_LABELS: Record<AccessProjection["role"], string> = {
  ceremonial: "Cerimonialista",
  churchBand: "Banda da Igreja",
  dj: "DJ",
  band1: "Banda",
  band2: "Banda",
};

function PlaylistSection({ url }: { url: string }) {
  return (
    <section className="public-section card playlist-card">
      <div className="playlist-card__copy">
        <span className="playlist-card__icon" aria-hidden="true">
          <Music2 size={20} />
        </span>
        <div>
          <h2 className="playlist-card__title">Playlist no Spotify</h2>
          <p className="playlist-card__lead">
            Referência completa das músicas para consulta, ensaio e execução no dia.
          </p>
        </div>
      </div>
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        className="admin-button playlist-card__link"
      >
        <ExternalLink size={18} aria-hidden="true" />
        Abrir playlist no Spotify
      </a>
    </section>
  );
}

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
      <div className="public-section__head">
        <h2>{title}</h2>
      </div>
      <ul className="music-grid">
        {visible.map((item) => (
          <li key={item.id} className="music-card">
            {item.moment && <span className="music-card__moment">{item.moment}</span>}
            <strong className="music-card__title">
              {item.title}
              {item.artist ? ` · ${item.artist}` : ""}
            </strong>
            {item.url && (
              <a href={item.url} target="_blank" rel="noreferrer" className="music-card__link">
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
  const roleLabel =
    projection.vendor?.name ||
    (projection.role === "ceremonial" ? ROLE_LABELS.ceremonial : ROLE_LABELS[projection.role]);
  const playlistUrl = projection.vendor?.playlistUrl?.trim() ?? "";

  return (
    <div className="public-view">
      <div className="access-hero card">
        <BrandHeader
          compact
          centered
          eyebrow={roleLabel}
          subtitle={formatWeddingDate(projection.couple.weddingDate)}
        />
        <div className="access-hero__actions">
          {playlistUrl ? (
            <a
              className="admin-button access-hero__playlist"
              href={playlistUrl}
              target="_blank"
              rel="noreferrer"
            >
              <Music2 size={18} aria-hidden="true" />
              Playlist no Spotify
            </a>
          ) : null}
          <a className="admin-button access-hero__pdf" href={`/acesso/${token}/pdf`} download>
            <Download size={18} aria-hidden="true" />
            Baixar PDF
          </a>
        </div>
      </div>

      <div className="public-stack">
        {playlistUrl ? <PlaylistSection url={playlistUrl} /> : null}

        <Timeline items={projection.timeline} />

        {projection.church && (
          <MusicList title="Cerimônia — Igreja" music={projection.church.music} />
        )}

        {projection.vendor && (
          <>
            {(projection.vendor.instructions ||
              projection.vendor.contactName ||
              projection.vendor.contactPhone) && (
              <section className="public-section card card--soft">
                <div className="public-section__head">
                  <h2>{projection.vendor.name}</h2>
                </div>
                {projection.vendor.contactName && (
                  <p className="public-detail">Contato: {projection.vendor.contactName}</p>
                )}
                {projection.vendor.contactPhone && (
                  <p className="public-detail">Telefone: {projection.vendor.contactPhone}</p>
                )}
                {projection.vendor.instructions && (
                  <p className="public-note">{projection.vendor.instructions}</p>
                )}
              </section>
            )}
            <Timeline items={projection.vendor.schedule} title="Horários" />
            <MusicList title="Repertório" music={projection.vendor.music} />
          </>
        )}

        {projection.ceremonial && (
          <CeremonialView profile={projection.ceremonial} timeline={projection.timeline} />
        )}

        {projection.contacts.length > 0 && (
          <section className="public-section card card--soft">
            <div className="public-section__head">
              <h2>Contatos úteis</h2>
            </div>
            <ul className="contact-grid">
              {projection.contacts.map((contact) => (
                <li key={contact.id} className="contact-card">
                  <span className="contact-card__role">{contact.role}</span>
                  <strong>{contact.name}</strong>
                  <p>
                    {[contact.phone, contact.email].filter(Boolean).join(" · ")}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
