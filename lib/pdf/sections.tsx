import { CEREMONIAL_SECTIONS, PROTOCOL_PHOTO_GROUPS } from "@/lib/wedding/ceremonial-fields";
import type { AccessProjection } from "@/lib/access/types";
import type { CeremonialProfile, MusicItem, TimelineItem } from "@/lib/wedding/types";

import {
  DataTable,
  ExternalLinkBlock,
  formatTimeRange,
  hasText,
  InfoCards,
  ParagraphBlock,
  QAList,
  Section,
  TagList,
} from "@/lib/pdf/components";

function visibleTimeline(items: TimelineItem[]) {
  return items.filter(
    (item) =>
      hasText(item.title) ||
      hasText(item.startsAt) ||
      hasText(item.description) ||
      hasText(item.notes) ||
      hasText(item.location),
  );
}

function visibleMusic(items: MusicItem[]) {
  return items.filter(
    (item) => hasText(item.moment) || hasText(item.title) || hasText(item.artist) || hasText(item.notes),
  );
}

export function TimelineSection({
  items,
  title = "Cronograma",
  subtitle = "Ordem dos eventos do dia",
}: {
  items: TimelineItem[];
  title?: string;
  subtitle?: string;
}) {
  const rows = visibleTimeline(items);
  if (rows.length === 0) return null;

  return (
    <Section title={title} subtitle={subtitle}>
      <DataTable
        rows={rows}
        emptyMessage="Nenhum ponto no cronograma."
        columns={[
          {
            key: "startsAt",
            title: "Horário",
            width: "14%",
            render: (row) => formatTimeRange(row.startsAt, row.endsAt),
          },
          { key: "title", title: "Evento", width: "24%" },
          { key: "location", title: "Local", width: "18%" },
          { key: "responsible", title: "Responsável", width: "16%" },
          {
            key: "description",
            title: "Detalhes",
            width: "28%",
            render: (row) => [row.description, row.notes].filter(hasText).join(" · "),
          },
        ]}
      />
    </Section>
  );
}

export function MusicSection({
  items,
  title,
  notes,
}: {
  items: MusicItem[];
  title: string;
  notes?: string;
}) {
  const rows = visibleMusic(items);
  if (rows.length === 0 && !notes?.trim()) return null;

  return (
    <Section title={title} subtitle="Repertório e referências">
      <ParagraphBlock label="Observações" text={notes ?? ""} />
      <DataTable
        rows={rows}
        emptyMessage="Nenhuma música cadastrada."
        columns={[
          { key: "moment", title: "Momento", width: "18%" },
          { key: "title", title: "Música", width: "28%" },
          { key: "artist", title: "Artista", width: "20%" },
          {
            key: "notes",
            title: "Observações / Link",
            width: "34%",
            render: (row) => [row.notes, row.url].filter(hasText).join(" · "),
          },
        ]}
      />
    </Section>
  );
}

export function ContactsSection({ projection }: { projection: AccessProjection }) {
  if (projection.contacts.length === 0) return null;

  return (
    <Section title="Contatos" subtitle="Fornecedores e responsáveis">
      <DataTable
        rows={projection.contacts}
        emptyMessage="Nenhum contato cadastrado."
        columns={[
          { key: "role", title: "Função", width: "22%" },
          { key: "name", title: "Nome", width: "26%" },
          { key: "phone", title: "Telefone", width: "22%" },
          { key: "email", title: "E-mail", width: "30%" },
        ]}
      />
    </Section>
  );
}

export function VendorSection({ projection }: { projection: AccessProjection }) {
  const vendor = projection.vendor;
  if (!vendor) return null;

  return (
    <>
      <Section title={vendor.name} subtitle="Dados da atração">
        <InfoCards
          items={[
            { label: "Contato", value: vendor.contactName },
            { label: "Telefone", value: vendor.contactPhone },
          ]}
        />
        <ParagraphBlock label="Instruções gerais" text={vendor.instructions} />
        <ExternalLinkBlock
          label="Playlist de referência"
          url={vendor.playlistUrl}
          linkText="Abrir playlist no Spotify"
        />
      </Section>
      <TimelineSection
        items={vendor.schedule}
        title="Horários da atração"
        subtitle="Momentos específicos desta equipe"
      />
      <MusicSection items={vendor.music} title="Repertório" />
    </>
  );
}

export function ChurchSection({ projection }: { projection: AccessProjection }) {
  const church = projection.church;
  const band =
    projection.vendor?.key === "churchBand"
      ? projection.vendor
      : projection.churchBandVendor;

  if (!church && !band) return null;

  return (
    <>
      {band && (
        <Section title={band.name} subtitle="Banda da cerimônia">
          <InfoCards
            items={[
              { label: "Contato", value: band.contactName },
              { label: "Telefone", value: band.contactPhone },
            ]}
          />
          <ParagraphBlock label="Instruções" text={band.instructions} />
          <ExternalLinkBlock
            label="Playlist de referência"
            url={band.playlistUrl}
            linkText="Abrir playlist no Spotify"
          />
        </Section>
      )}
      {church && (
        <MusicSection items={church.music} title="Músicas da cerimônia" notes={church.notes} />
      )}
    </>
  );
}

function buildCeremonialQuestions(
  profile: CeremonialProfile,
  sectionKey: keyof typeof CEREMONIAL_SECTIONS,
) {
  const section = CEREMONIAL_SECTIONS[sectionKey];
  const answers = profile[sectionKey] as Record<string, string>;

  return section.fields.map((field) => ({
    id: `${sectionKey}-${field.key}`,
    question: field.label,
    answer: String(answers[field.key] ?? ""),
  }));
}

export function CeremonialSection({ profile }: { profile: CeremonialProfile }) {
  return (
    <>
      <Section title="Comunicação" subtitle="Canais de contato do cerimonial">
        <InfoCards
          items={[
            {
              label: "E-mails",
              value: profile.communication.emails.join(", "),
            },
            {
              label: "Telefones",
              value: profile.communication.phones.join(", "),
            },
          ]}
        />
      </Section>

      <Section title="Locais e família" subtitle="Endereços e particularidades">
        <ParagraphBlock label="Confirmação dos locais" text={profile.locations} />
        <ParagraphBlock label="Relações familiares" text={profile.familyNotes} />
      </Section>

      <Section title="Cortejo e família" subtitle="Integrantes e ordem de entrada">
        <DataTable
          rows={profile.procession}
          emptyMessage="Nenhum integrante cadastrado."
          columns={[
            { key: "name", title: "Nome", width: "17%" },
            { key: "group", title: "Grupo", width: "13%" },
            { key: "relationship", title: "Parentesco", width: "13%" },
            { key: "age", title: "Idade", width: "8%" },
            { key: "guardian", title: "Responsável", width: "14%" },
            { key: "phone", title: "Telefone", width: "13%" },
            {
              key: "signsAtAltar",
              title: "Altar",
              width: "7%",
              render: (row) => (row.signsAtAltar ? "Sim" : "—"),
            },
            { key: "email", title: "E-mail", width: "15%" },
          ]}
        />
      </Section>

      <Section title="Ficha técnica" subtitle="Operação e serviços">
        <ParagraphBlock label="Ficha técnica" text={profile.technicalSheet} />
        <ParagraphBlock label="Outros serviços" text={profile.services} />
      </Section>

      {(Object.keys(CEREMONIAL_SECTIONS) as Array<keyof typeof CEREMONIAL_SECTIONS>).map(
        (sectionKey) => {
          const section = CEREMONIAL_SECTIONS[sectionKey];
          return (
            <Section key={sectionKey} title={section.title}>
              <QAList items={buildCeremonialQuestions(profile, sectionKey)} />
            </Section>
          );
        },
      )}

      <Section title="Fotos protocolares" subtitle="Grupos obrigatórios">
        <TagList tags={[...PROTOCOL_PHOTO_GROUPS]} activeTags={profile.protocolPhotos} />
      </Section>

      <Section title="Observações finais">
        <ParagraphBlock label="Notas gerais" text={profile.notes} />
      </Section>
    </>
  );
}

export function CoupleOverview({ projection }: { projection: AccessProjection }) {
  return (
    <Section title="Informações do evento" subtitle="Resumo geral">
      <InfoCards
        items={[
          { label: "Cerimônia", value: projection.couple.church },
          { label: "Recepção", value: projection.couple.reception },
        ]}
      />
    </Section>
  );
}
