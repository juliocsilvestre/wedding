"use client";

import { CeremonialEditor } from "@/components/admin/ceremonial-editor";
import { ItemListEditor } from "@/components/admin/item-list-editor";
import { LinkManager } from "@/components/admin/link-manager";
import { ModuleToolbar } from "@/components/admin/module-toolbar";
import { Field, Input, TextArea } from "@/components/ui/field";
import type { AdminPdfModule } from "@/lib/access/admin-projection";
import type { AccessLinkRecord } from "@/lib/access/links";
import { createId } from "@/lib/wedding/id";
import { normalizeExternalUrl } from "@/lib/wedding/normalize-url";
import type {
  AccessRole,
  MusicItem,
  TimelineItem,
  VendorKey,
  VendorPlan,
  WeddingContent,
} from "@/lib/wedding/types";

type ModuleEditorProps = {
  activeTab: string;
  content: WeddingContent;
  initialLinks: AccessLinkRecord[];
  onChange: (content: WeddingContent) => void;
};

const ALL_ROLES: AccessRole[] = ["ceremonial", "churchBand", "dj", "band1", "band2"];

const ROLE_LABELS: Record<AccessRole, string> = {
  ceremonial: "Cerimonial",
  churchBand: "Igreja",
  dj: "DJ",
  band1: "Banda 1",
  band2: "Banda 2",
};

function vendorPdfModule(vendorKey: VendorKey): AdminPdfModule {
  return vendorKey === "churchBand" ? "igreja" : vendorKey;
}

function isBandVendor(vendorKey: VendorKey) {
  return vendorKey === "churchBand" || vendorKey === "band1" || vendorKey === "band2";
}

function updateVendor(
  content: WeddingContent,
  vendorKey: VendorKey,
  patch: Partial<VendorPlan>,
): WeddingContent {
  return {
    ...content,
    vendors: {
      ...content.vendors,
      [vendorKey]: { ...content.vendors[vendorKey], ...patch },
    },
  };
}

function VendorProfileCard({
  vendor,
  vendorKey,
  content,
  onChange,
  nameLabel = "Nome da atração",
  namePlaceholder = "Ex.: DJ João, Banda XYZ",
}: {
  vendor: VendorPlan;
  vendorKey: VendorKey;
  content: WeddingContent;
  onChange: (content: WeddingContent) => void;
  nameLabel?: string;
  namePlaceholder?: string;
}) {
  return (
    <div className="admin-panel-card">
      <ModuleToolbar
        module={vendorPdfModule(vendorKey)}
        content={content}
        titleSlot={
          <Field label={nameLabel} className="vendor-header__title">
            <Input
              className="input--prominent"
              value={vendor.name}
              placeholder={namePlaceholder}
              onChange={(event) =>
                onChange(updateVendor(content, vendorKey, { name: event.target.value }))
              }
            />
          </Field>
        }
      />
      <div className="admin-form">
        <div className="admin-form__row admin-form__row--2">
          <Field label="Nome do contato">
            <Input
              value={vendor.contactName}
              onChange={(event) =>
                onChange(updateVendor(content, vendorKey, { contactName: event.target.value }))
              }
            />
          </Field>
          <Field label="Telefone">
            <Input
              value={vendor.contactPhone}
              onChange={(event) =>
                onChange(updateVendor(content, vendorKey, { contactPhone: event.target.value }))
              }
            />
          </Field>
        </div>
        <Field label="Instruções">
          <TextArea
            rows={5}
            value={vendor.instructions}
            placeholder="Orientações gerais para esta atração"
            onChange={(event) =>
              onChange(updateVendor(content, vendorKey, { instructions: event.target.value }))
            }
          />
        </Field>
        {isBandVendor(vendorKey) && (
          <Field label="Playlist no Spotify">
            <Input
              type="url"
              value={vendor.playlistUrl}
              placeholder="https://open.spotify.com/playlist/..."
              onChange={(event) =>
                onChange(updateVendor(content, vendorKey, { playlistUrl: event.target.value }))
              }
              onBlur={(event) => {
                const normalized = normalizeExternalUrl(event.target.value);
                if (normalized !== event.target.value) {
                  onChange(updateVendor(content, vendorKey, { playlistUrl: normalized }));
                }
              }}
            />
          </Field>
        )}
      </div>
    </div>
  );
}

function isMusicEmpty(item: MusicItem) {
  return (
    !item.moment.trim() &&
    !item.title.trim() &&
    !item.artist.trim() &&
    !item.url.trim() &&
    !item.notes.trim()
  );
}

function isTimelineEmpty(item: TimelineItem) {
  return (
    !item.title.trim() &&
    !item.startsAt.trim() &&
    !item.endsAt.trim() &&
    !item.location.trim() &&
    !item.responsible.trim() &&
    !item.description.trim() &&
    !item.notes.trim()
  );
}

function MusicEditor({
  label,
  items,
  onChange,
}: {
  label: string;
  items: MusicItem[];
  onChange: (items: MusicItem[]) => void;
}) {
  return (
    <section className="admin-section">
      <h3 className="section-title">{label}</h3>
      <ItemListEditor
        items={items}
        onChange={onChange}
        addLabel="Adicionar música"
        emptyMessage="Nenhuma música cadastrada."
        createItem={() => ({
          id: createId("music"),
          moment: "",
          title: "",
          artist: "",
          url: "",
          notes: "",
          required: false,
        })}
        isEmpty={isMusicEmpty}
        getTitle={(item) => item.title || item.moment || "Música sem título"}
        getSubtitle={(item) =>
          [item.moment, item.artist, item.notes].filter(Boolean).join(" · ")
        }
        renderForm={({ item, update, onClose, onRemove }) => (
          <div className="admin-form">
            <Field label="Momento">
              <Input
                value={item.moment}
                placeholder="Entrada, primeira dança..."
                onChange={(event) => update({ moment: event.target.value })}
              />
            </Field>
            <div className="admin-form__row admin-form__row--2">
              <Field label="Música">
                <Input
                  value={item.title}
                  onChange={(event) => update({ title: event.target.value })}
                />
              </Field>
              <Field label="Artista">
                <Input
                  value={item.artist}
                  onChange={(event) => update({ artist: event.target.value })}
                />
              </Field>
            </div>
            <Field label="Link">
              <Input
                type="url"
                value={item.url}
                placeholder="https://"
                onChange={(event) => update({ url: event.target.value })}
              />
            </Field>
            <Field label="Observações">
              <TextArea
                rows={2}
                value={item.notes}
                onChange={(event) => update({ notes: event.target.value })}
              />
            </Field>
            <div className="admin-block__actions">
              <button
                type="button"
                className="admin-button admin-button--sm admin-button--ghost"
                onClick={onRemove}
              >
                Remover
              </button>
              <button type="button" className="admin-button admin-button--sm" onClick={onClose}>
                Concluir
              </button>
            </div>
          </div>
        )}
      />
    </section>
  );
}

function TimelineEditor({
  items,
  onChange,
  defaultDate,
  content,
  showToolbar = true,
  sectionTitle = "Horários",
}: {
  items: TimelineItem[];
  onChange: (items: TimelineItem[]) => void;
  defaultDate: string;
  content: WeddingContent;
  showToolbar?: boolean;
  sectionTitle?: string;
}) {
  return (
    <section className="admin-section">
      {showToolbar ? (
        <ModuleToolbar
          title="Cronograma"
          subtitle="Ordem dos eventos do casamento"
          module="cronograma"
          content={content}
        />
      ) : (
        <h3 className="section-title">{sectionTitle}</h3>
      )}
      <ItemListEditor
        items={items}
        onChange={onChange}
        addLabel="Adicionar ponto"
        emptyMessage="Nenhum horário cadastrado."
        createItem={() => ({
          id: createId("timeline"),
          title: "",
          date: defaultDate,
          startsAt: "",
          endsAt: "",
          location: "",
          responsible: "",
          description: "",
          notes: "",
          audience: ["ceremonial"] as AccessRole[],
        })}
        isEmpty={isTimelineEmpty}
        getTitle={(item) => item.title || "Ponto sem título"}
        getSubtitle={(item) =>
          [
            item.startsAt && (item.endsAt ? `${item.startsAt}-${item.endsAt}` : item.startsAt),
            item.location,
            item.responsible,
          ]
            .filter(Boolean)
            .join(" · ")
        }
        renderForm={({ item, update, onClose, onRemove }) => (
          <div className="admin-form">
            <Field label="Título">
              <Input
                value={item.title}
                onChange={(event) => update({ title: event.target.value })}
              />
            </Field>
            <div className="admin-form__row admin-form__row--3">
              <Field label="Data">
                <Input
                  type="date"
                  value={item.date}
                  onChange={(event) => update({ date: event.target.value })}
                />
              </Field>
              <Field label="Início">
                <Input
                  type="time"
                  value={item.startsAt}
                  onChange={(event) => update({ startsAt: event.target.value })}
                />
              </Field>
              <Field label="Fim">
                <Input
                  type="time"
                  value={item.endsAt}
                  onChange={(event) => update({ endsAt: event.target.value })}
                />
              </Field>
            </div>
            <div className="admin-form__row admin-form__row--2">
              <Field label="Local">
                <Input
                  value={item.location}
                  onChange={(event) => update({ location: event.target.value })}
                />
              </Field>
              <Field label="Responsável">
                <Input
                  value={item.responsible}
                  onChange={(event) => update({ responsible: event.target.value })}
                />
              </Field>
            </div>
            <Field label="Descrição">
              <TextArea
                rows={3}
                value={item.description}
                onChange={(event) => update({ description: event.target.value })}
              />
            </Field>
            <Field label="Observações">
              <TextArea
                rows={2}
                value={item.notes}
                onChange={(event) => update({ notes: event.target.value })}
              />
            </Field>
            <fieldset className="admin-fieldset">
              <legend>Visível para</legend>
              {ALL_ROLES.map((role) => (
                <label key={role} className="admin-checkbox">
                  <input
                    type="checkbox"
                    checked={item.audience.includes(role)}
                    onChange={(event) => {
                      const audience = event.target.checked
                        ? [...item.audience, role]
                        : item.audience.filter((value) => value !== role);
                      update({ audience });
                    }}
                  />
                  {ROLE_LABELS[role]}
                </label>
              ))}
            </fieldset>
            <div className="admin-block__actions">
              <button
                type="button"
                className="admin-button admin-button--sm admin-button--ghost"
                onClick={onRemove}
              >
                Remover
              </button>
              <button type="button" className="admin-button admin-button--sm" onClick={onClose}>
                Concluir
              </button>
            </div>
          </div>
        )}
      />
    </section>
  );
}

function VendorEditor({
  vendorKey,
  content,
  onChange,
}: {
  vendorKey: VendorKey;
  content: WeddingContent;
  onChange: (content: WeddingContent) => void;
}) {
  const vendor = content.vendors[vendorKey];

  return (
    <>
      <section className="admin-section">
        <VendorProfileCard
          vendor={vendor}
          vendorKey={vendorKey}
          content={content}
          onChange={onChange}
        />
      </section>
      <TimelineEditor
        items={vendor.schedule}
        defaultDate={content.couple.weddingDate}
        content={content}
        showToolbar={false}
        sectionTitle="Horários da atração"
        onChange={(schedule) =>
          onChange({
            ...content,
            vendors: {
              ...content.vendors,
              [vendorKey]: { ...vendor, schedule },
            },
          })
        }
      />
      <MusicEditor
        label="Repertório"
        items={vendor.music}
        onChange={(music) =>
          onChange({
            ...content,
            vendors: {
              ...content.vendors,
              [vendorKey]: { ...vendor, music },
            },
          })
        }
      />
    </>
  );
}

export function ModuleEditor({ activeTab, content, initialLinks, onChange }: ModuleEditorProps) {
  if (activeTab === "cronograma") {
    return (
      <TimelineEditor
        items={content.timeline}
        defaultDate={content.couple.weddingDate}
        content={content}
        onChange={(timeline) => onChange({ ...content, timeline })}
      />
    );
  }

  if (activeTab === "igreja") {
    return (
      <>
        <section className="admin-section">
          <VendorProfileCard
            vendor={content.vendors.churchBand}
            vendorKey="churchBand"
            content={content}
            onChange={onChange}
            nameLabel="Nome da banda / grupo"
            namePlaceholder="Ex.: Banda da Igreja, Coral São José"
          />
          <div className="admin-panel-card admin-panel-card--nested">
            <Field label="Observações da igreja" htmlFor="church-notes">
              <TextArea
                id="church-notes"
                rows={4}
                value={content.church.notes}
                placeholder="Detalhes da cerimônia, equipamentos, ensaios..."
                onChange={(event) =>
                  onChange({
                    ...content,
                    church: { ...content.church, notes: event.target.value },
                  })
                }
              />
            </Field>
          </div>
        </section>
        <MusicEditor
          label="Músicas da cerimônia"
          items={content.church.music}
          onChange={(music) => onChange({ ...content, church: { ...content.church, music } })}
        />
      </>
    );
  }

  if (activeTab === "dj") {
    return <VendorEditor vendorKey="dj" content={content} onChange={onChange} />;
  }

  if (activeTab === "band1") {
    return <VendorEditor vendorKey="band1" content={content} onChange={onChange} />;
  }

  if (activeTab === "band2") {
    return <VendorEditor vendorKey="band2" content={content} onChange={onChange} />;
  }

  if (activeTab === "cerimonial") {
    return (
      <section className="admin-section ceremonial-tab">
        <ModuleToolbar
          title="Central do Cerimonial"
          subtitle="Ficha operacional para o cerimonialista"
          module="cerimonial"
          content={content}
        />
        <CeremonialEditor
          value={content.ceremonial}
          onChange={(ceremonial) => onChange({ ...content, ceremonial })}
        />
      </section>
    );
  }

  if (activeTab === "contatos") {
    return (
      <section className="admin-section">
        <ModuleToolbar
          title="Contatos"
          subtitle="Fornecedores e responsáveis"
          module="contatos"
          content={content}
        />
        {content.contacts.map((contact, index) => (
          <div key={contact.id} className="admin-row">
            <Field label="Função">
              <Input
                value={contact.role}
                onChange={(event) => {
                  const next = [...content.contacts];
                  next[index] = { ...contact, role: event.target.value };
                  onChange({ ...content, contacts: next });
                }}
              />
            </Field>
            <Field label="Nome">
              <Input
                value={contact.name}
                onChange={(event) => {
                  const next = [...content.contacts];
                  next[index] = { ...contact, name: event.target.value };
                  onChange({ ...content, contacts: next });
                }}
              />
            </Field>
            <Field label="Telefone">
              <Input
                value={contact.phone}
                onChange={(event) => {
                  const next = [...content.contacts];
                  next[index] = { ...contact, phone: event.target.value };
                  onChange({ ...content, contacts: next });
                }}
              />
            </Field>
            <Field label="E-mail">
              <Input
                value={contact.email}
                onChange={(event) => {
                  const next = [...content.contacts];
                  next[index] = { ...contact, email: event.target.value };
                  onChange({ ...content, contacts: next });
                }}
              />
            </Field>
          </div>
        ))}
        <button
          type="button"
          className="admin-button admin-button--ghost"
          onClick={() =>
            onChange({
              ...content,
              contacts: [
                ...content.contacts,
                {
                  id: createId("contact"),
                  role: "",
                  name: "",
                  phone: "",
                  email: "",
                  visibleTo: ["ceremonial"],
                },
              ],
            })
          }
        >
          Adicionar contato
        </button>
      </section>
    );
  }

  if (activeTab === "links") {
    return <LinkManager initialLinks={initialLinks} />;
  }

  return null;
}
