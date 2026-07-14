"use client";

import { CeremonialEditor } from "@/components/admin/ceremonial-editor";
import { LinkManager } from "@/components/admin/link-manager";
import { createId } from "@/lib/wedding/id";
import type { AccessLinkRecord } from "@/lib/access/links";
import type { AccessRole, MusicItem, TimelineItem, VendorKey, WeddingContent } from "@/lib/wedding/types";

type ModuleEditorProps = {
  activeTab: string;
  content: WeddingContent;
  initialLinks: AccessLinkRecord[];
  onChange: (content: WeddingContent) => void;
};

const ALL_ROLES: AccessRole[] = ["ceremonial", "churchBand", "dj", "band1", "band2"];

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
      <h3>{label}</h3>
      {items.map((item, index) => (
        <div key={item.id} className="admin-row">
          <label>
            Momento
            <input
              value={item.moment}
              onChange={(event) => {
                const next = [...items];
                next[index] = { ...item, moment: event.target.value };
                onChange(next);
              }}
            />
          </label>
          <label>
            Música
            <input
              value={item.title}
              onChange={(event) => {
                const next = [...items];
                next[index] = { ...item, title: event.target.value };
                onChange(next);
              }}
            />
          </label>
          <label>
            Artista
            <input
              value={item.artist}
              onChange={(event) => {
                const next = [...items];
                next[index] = { ...item, artist: event.target.value };
                onChange(next);
              }}
            />
          </label>
          <label>
            Link
            <input
              type="url"
              value={item.url}
              onChange={(event) => {
                const next = [...items];
                next[index] = { ...item, url: event.target.value };
                onChange(next);
              }}
            />
          </label>
          <label>
            Observações
            <input
              value={item.notes}
              onChange={(event) => {
                const next = [...items];
                next[index] = { ...item, notes: event.target.value };
                onChange(next);
              }}
            />
          </label>
          <button
            type="button"
            className="admin-button admin-button--ghost"
            onClick={() => onChange(items.filter((_, i) => i !== index))}
          >
            Remover
          </button>
        </div>
      ))}
      <button
        type="button"
        className="admin-button admin-button--ghost"
        onClick={() =>
          onChange([
            ...items,
            {
              id: createId("music"),
              moment: "",
              title: "",
              artist: "",
              url: "",
              notes: "",
              required: false,
            },
          ])
        }
      >
        Adicionar música
      </button>
    </section>
  );
}

function TimelineEditor({
  items,
  onChange,
  defaultDate,
}: {
  items: TimelineItem[];
  onChange: (items: TimelineItem[]) => void;
  defaultDate: string;
}) {
  return (
    <section className="admin-section">
      <h3>Cronograma</h3>
      {items.map((item, index) => (
        <div key={item.id} className="admin-row">
          <label>
            Título
            <input
              value={item.title}
              onChange={(event) => {
                const next = [...items];
                next[index] = { ...item, title: event.target.value };
                onChange(next);
              }}
            />
          </label>
          <label>
            Data
            <input
              type="date"
              value={item.date}
              onChange={(event) => {
                const next = [...items];
                next[index] = { ...item, date: event.target.value };
                onChange(next);
              }}
            />
          </label>
          <label>
            Início
            <input
              type="time"
              value={item.startsAt}
              onChange={(event) => {
                const next = [...items];
                next[index] = { ...item, startsAt: event.target.value };
                onChange(next);
              }}
            />
          </label>
          <label>
            Fim
            <input
              type="time"
              value={item.endsAt}
              onChange={(event) => {
                const next = [...items];
                next[index] = { ...item, endsAt: event.target.value };
                onChange(next);
              }}
            />
          </label>
          <label>
            Local
            <input
              value={item.location}
              onChange={(event) => {
                const next = [...items];
                next[index] = { ...item, location: event.target.value };
                onChange(next);
              }}
            />
          </label>
          <label>
            Responsável
            <input
              value={item.responsible}
              onChange={(event) => {
                const next = [...items];
                next[index] = { ...item, responsible: event.target.value };
                onChange(next);
              }}
            />
          </label>
          <label>
            Descrição
            <input
              value={item.description}
              onChange={(event) => {
                const next = [...items];
                next[index] = { ...item, description: event.target.value };
                onChange(next);
              }}
            />
          </label>
          <label>
            Observações
            <input
              value={item.notes}
              onChange={(event) => {
                const next = [...items];
                next[index] = { ...item, notes: event.target.value };
                onChange(next);
              }}
            />
          </label>
          <fieldset className="admin-fieldset">
            <legend>Visível para</legend>
            {ALL_ROLES.map((role) => (
              <label key={role} className="admin-checkbox">
                <input
                  type="checkbox"
                  checked={item.audience.includes(role)}
                  onChange={(event) => {
                    const next = [...items];
                    const audience = event.target.checked
                      ? [...item.audience, role]
                      : item.audience.filter((value) => value !== role);
                    next[index] = { ...item, audience };
                    onChange(next);
                  }}
                />
                {role}
              </label>
            ))}
          </fieldset>
          <button
            type="button"
            className="admin-button admin-button--ghost"
            onClick={() => onChange(items.filter((_, i) => i !== index))}
          >
            Remover
          </button>
        </div>
      ))}
      <button
        type="button"
        className="admin-button admin-button--ghost"
        onClick={() =>
          onChange([
            ...items,
            {
              id: createId("timeline"),
              title: "",
              date: defaultDate,
              startsAt: "",
              endsAt: "",
              location: "",
              responsible: "",
              description: "",
              notes: "",
              audience: ["ceremonial"],
            },
          ])
        }
      >
        Adicionar ponto
      </button>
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
        <h3>{vendor.name}</h3>
        <label>
          Contato
          <input
            value={vendor.contactName}
            onChange={(event) =>
              onChange({
                ...content,
                vendors: {
                  ...content.vendors,
                  [vendorKey]: { ...vendor, contactName: event.target.value },
                },
              })
            }
          />
        </label>
        <label>
          Telefone
          <input
            value={vendor.contactPhone}
            onChange={(event) =>
              onChange({
                ...content,
                vendors: {
                  ...content.vendors,
                  [vendorKey]: { ...vendor, contactPhone: event.target.value },
                },
              })
            }
          />
        </label>
        <label>
          Instruções
          <textarea
            value={vendor.instructions}
            onChange={(event) =>
              onChange({
                ...content,
                vendors: {
                  ...content.vendors,
                  [vendorKey]: { ...vendor, instructions: event.target.value },
                },
              })
            }
          />
        </label>
      </section>
      <TimelineEditor
        items={vendor.schedule}
        defaultDate={content.couple.weddingDate}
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
        onChange={(timeline) => onChange({ ...content, timeline })}
      />
    );
  }

  if (activeTab === "igreja") {
    return (
      <>
        <section className="admin-section">
          <label htmlFor="church-notes">Observações da igreja</label>
          <textarea
            id="church-notes"
            value={content.church.notes}
            onChange={(event) =>
              onChange({ ...content, church: { ...content.church, notes: event.target.value } })
            }
          />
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
      <CeremonialEditor
        value={content.ceremonial}
        onChange={(ceremonial) => onChange({ ...content, ceremonial })}
      />
    );
  }

  if (activeTab === "contatos") {
    return (
      <section className="admin-section">
        <h3>Contatos</h3>
        {content.contacts.map((contact, index) => (
          <div key={contact.id} className="admin-row">
            <label>
              Função
              <input
                value={contact.role}
                onChange={(event) => {
                  const next = [...content.contacts];
                  next[index] = { ...contact, role: event.target.value };
                  onChange({ ...content, contacts: next });
                }}
              />
            </label>
            <label>
              Nome
              <input
                value={contact.name}
                onChange={(event) => {
                  const next = [...content.contacts];
                  next[index] = { ...contact, name: event.target.value };
                  onChange({ ...content, contacts: next });
                }}
              />
            </label>
            <label>
              Telefone
              <input
                value={contact.phone}
                onChange={(event) => {
                  const next = [...content.contacts];
                  next[index] = { ...contact, phone: event.target.value };
                  onChange({ ...content, contacts: next });
                }}
              />
            </label>
            <label>
              E-mail
              <input
                value={contact.email}
                onChange={(event) => {
                  const next = [...content.contacts];
                  next[index] = { ...contact, email: event.target.value };
                  onChange({ ...content, contacts: next });
                }}
              />
            </label>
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

  if (activeTab === "financeiro") {
    return (
      <section className="admin-section">
        <h3>Financeiro</h3>
        {content.finance.suppliers.map((supplier, index) => (
          <div key={supplier.id} className="admin-row">
            <label>
              Fornecedor
              <input value={supplier.name} readOnly />
            </label>
            <label>
              Total
              <input
                type="number"
                min={0}
                value={supplier.total}
                onChange={(event) => {
                  const next = [...content.finance.suppliers];
                  next[index] = { ...supplier, total: Number(event.target.value) };
                  onChange({ ...content, finance: { ...content.finance, suppliers: next } });
                }}
              />
            </label>
            <label>
              Pago
              <input
                type="number"
                min={0}
                value={supplier.paid}
                onChange={(event) => {
                  const next = [...content.finance.suppliers];
                  next[index] = { ...supplier, paid: Number(event.target.value) };
                  onChange({ ...content, finance: { ...content.finance, suppliers: next } });
                }}
              />
            </label>
            <label>
              Vencimento
              <input
                type="date"
                value={supplier.dueDate}
                onChange={(event) => {
                  const next = [...content.finance.suppliers];
                  next[index] = { ...supplier, dueDate: event.target.value };
                  onChange({ ...content, finance: { ...content.finance, suppliers: next } });
                }}
              />
            </label>
          </div>
        ))}
        <label>
          Dados bancários / PIX
          <textarea
            value={content.finance.bankNotes}
            onChange={(event) =>
              onChange({
                ...content,
                finance: { ...content.finance, bankNotes: event.target.value },
              })
            }
          />
        </label>
      </section>
    );
  }

  if (activeTab === "links") {
    return <LinkManager initialLinks={initialLinks} />;
  }

  return null;
}
