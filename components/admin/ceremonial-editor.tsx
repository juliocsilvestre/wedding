"use client";

import { useState } from "react";

import { ItemListEditor } from "@/components/admin/item-list-editor";
import { Field, Input, TextArea } from "@/components/ui/field";
import { CEREMONIAL_SECTIONS, PROTOCOL_PHOTO_GROUPS } from "@/lib/wedding/ceremonial-fields";
import { createId } from "@/lib/wedding/id";
import type { CeremonialProfile } from "@/lib/wedding/types";

type CeremonialEditorProps = {
  value: CeremonialProfile;
  onChange: (value: CeremonialProfile) => void;
};

type CeremonialSectionKey = keyof typeof CEREMONIAL_SECTIONS;

type SectionId =
  | "communication"
  | "locations"
  | "procession"
  | "technical"
  | "preCeremony"
  | "ceremony"
  | "reception"
  | "party"
  | "photos"
  | "notes";

const SECTIONS: Array<{ id: SectionId; title: string; hint: string }> = [
  { id: "communication", title: "Comunicação", hint: "E-mails e telefones de contato" },
  { id: "locations", title: "Locais e família", hint: "Endereços e relações familiares" },
  { id: "procession", title: "Cortejo", hint: "Integrantes e ordem de entrada" },
  { id: "technical", title: "Ficha técnica", hint: "Equipamentos e serviços" },
  { id: "preCeremony", title: "Pré-cerimônia", hint: "Making off e first look" },
  { id: "ceremony", title: "Cerimônia", hint: "Entradas, alianças e momentos" },
  { id: "reception", title: "Recepção", hint: "Brinde, dança e cumprimentos" },
  { id: "party", title: "Festa", hint: "Bebidas, mesas e clima da festa" },
  { id: "photos", title: "Fotos protocolares", hint: "Grupos obrigatórios de foto" },
  { id: "notes", title: "Observações", hint: "Detalhes extras para o cerimonial" },
];

function isProcessionEmpty(member: CeremonialProfile["procession"][number]) {
  return (
    !member.group.trim() &&
    !member.name.trim() &&
    !member.age.trim() &&
    !member.guardian.trim() &&
    !member.phone.trim() &&
    !member.email.trim() &&
    !member.relationship.trim()
  );
}

function QuestionSection({
  sectionKey,
  value,
  onChange,
}: {
  sectionKey: CeremonialSectionKey;
  value: CeremonialProfile;
  onChange: (value: CeremonialProfile) => void;
}) {
  const section = CEREMONIAL_SECTIONS[sectionKey];
  const answers = value[sectionKey];

  return (
    <div className="question-list">
      {section.fields.map((field, index) => (
        <article key={field.key} className="question-card">
          <span className="question-card__index">{index + 1}</span>
          <div className="question-card__body">
            <p className="question-card__prompt">{field.label}</p>
            <TextArea
              rows={2}
              value={String(answers[field.key] ?? "")}
              placeholder="Escreva aqui..."
              onChange={(event) =>
                onChange({
                  ...value,
                  [sectionKey]: {
                    ...answers,
                    [field.key]: event.target.value,
                  },
                })
              }
            />
          </div>
        </article>
      ))}
    </div>
  );
}

function SectionPanel({
  sectionId,
  value,
  onChange,
}: {
  sectionId: SectionId;
  value: CeremonialProfile;
  onChange: (value: CeremonialProfile) => void;
}) {
  if (sectionId === "communication") {
    return (
      <div className="admin-form">
        <Field label="E-mails">
          <Input
            value={value.communication.emails.join(", ")}
            placeholder="Separados por vírgula"
            onChange={(event) =>
              onChange({
                ...value,
                communication: {
                  ...value.communication,
                  emails: event.target.value
                    .split(",")
                    .map((item) => item.trim())
                    .filter(Boolean),
                },
              })
            }
          />
        </Field>
        <Field label="Telefones">
          <Input
            value={value.communication.phones.join(", ")}
            placeholder="Separados por vírgula"
            onChange={(event) =>
              onChange({
                ...value,
                communication: {
                  ...value.communication,
                  phones: event.target.value
                    .split(",")
                    .map((item) => item.trim())
                    .filter(Boolean),
                },
              })
            }
          />
        </Field>
      </div>
    );
  }

  if (sectionId === "locations") {
    return (
      <div className="admin-form">
        <Field label="Confirmação dos locais">
          <TextArea
            rows={5}
            value={value.locations}
            placeholder="Igreja, salão, making off, estacionamento..."
            onChange={(event) => onChange({ ...value, locations: event.target.value })}
          />
        </Field>
        <Field label="Particularidades das relações familiares">
          <TextArea
            rows={5}
            value={value.familyNotes}
            placeholder="Divórcios, famílias separadas, assentos, sensibilidades..."
            onChange={(event) => onChange({ ...value, familyNotes: event.target.value })}
          />
        </Field>
      </div>
    );
  }

  if (sectionId === "procession") {
    return (
      <ItemListEditor
        items={value.procession}
        onChange={(procession) => onChange({ ...value, procession })}
        addLabel="Adicionar integrante"
        emptyMessage="Nenhum integrante cadastrado."
        createItem={() => ({
          id: createId("procession"),
          group: "",
          name: "",
          age: "",
          guardian: "",
          phone: "",
          email: "",
          relationship: "",
          signsAtAltar: false,
        })}
        isEmpty={isProcessionEmpty}
        getTitle={(member) => member.name || member.group || "Integrante sem nome"}
        getSubtitle={(member) =>
          [member.group, member.relationship, member.phone].filter(Boolean).join(" · ")
        }
        renderForm={({ item, update, onClose, onRemove }) => (
          <div className="admin-form">
            <div className="admin-form__row admin-form__row--2">
              <Field label="Grupo">
                <Input
                  value={item.group}
                  placeholder="Padrinhos, daminhas..."
                  onChange={(event) => update({ group: event.target.value })}
                />
              </Field>
              <Field label="Nome">
                <Input value={item.name} onChange={(event) => update({ name: event.target.value })} />
              </Field>
            </div>
            <div className="admin-form__row admin-form__row--3">
              <Field label="Idade">
                <Input value={item.age} onChange={(event) => update({ age: event.target.value })} />
              </Field>
              <Field label="Responsável">
                <Input
                  value={item.guardian}
                  onChange={(event) => update({ guardian: event.target.value })}
                />
              </Field>
              <Field label="Parentesco">
                <Input
                  value={item.relationship}
                  onChange={(event) => update({ relationship: event.target.value })}
                />
              </Field>
            </div>
            <div className="admin-form__row admin-form__row--2">
              <Field label="Telefone">
                <Input value={item.phone} onChange={(event) => update({ phone: event.target.value })} />
              </Field>
              <Field label="E-mail">
                <Input value={item.email} onChange={(event) => update({ email: event.target.value })} />
              </Field>
            </div>
            <label className="admin-checkbox">
              <input
                type="checkbox"
                checked={item.signsAtAltar}
                onChange={(event) => update({ signsAtAltar: event.target.checked })}
              />
              Assina no altar
            </label>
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
    );
  }

  if (sectionId === "technical") {
    return (
      <div className="admin-form">
        <Field label="Ficha técnica">
          <TextArea
            rows={6}
            value={value.technicalSheet}
            placeholder="Equipamentos, pontos de energia, palco, iluminação..."
            onChange={(event) => onChange({ ...value, technicalSheet: event.target.value })}
          />
        </Field>
        <Field label="Outros serviços">
          <TextArea
            rows={5}
            value={value.services}
            placeholder="Buffet, segurança, transporte, brindes..."
            onChange={(event) => onChange({ ...value, services: event.target.value })}
          />
        </Field>
      </div>
    );
  }

  if (
    sectionId === "preCeremony" ||
    sectionId === "ceremony" ||
    sectionId === "reception" ||
    sectionId === "party"
  ) {
    return <QuestionSection sectionKey={sectionId} value={value} onChange={onChange} />;
  }

  if (sectionId === "photos") {
    return (
      <div className="photo-checklist">
        {PROTOCOL_PHOTO_GROUPS.map((photo) => (
          <label key={photo} className="photo-checklist__item">
            <input
              type="checkbox"
              checked={value.protocolPhotos.includes(photo)}
              onChange={(event) =>
                onChange({
                  ...value,
                  protocolPhotos: event.target.checked
                    ? [...value.protocolPhotos, photo]
                    : value.protocolPhotos.filter((item) => item !== photo),
                })
              }
            />
            <span>{photo}</span>
          </label>
        ))}
      </div>
    );
  }

  return (
    <Field label="Observações gerais">
      <TextArea
        rows={6}
        value={value.notes}
        placeholder="Qualquer detalhe extra que o cerimonialista precise saber"
        onChange={(event) => onChange({ ...value, notes: event.target.value })}
      />
    </Field>
  );
}

export function CeremonialEditor({ value, onChange }: CeremonialEditorProps) {
  const [activeSection, setActiveSection] = useState<SectionId>("communication");
  const current = SECTIONS.find((section) => section.id === activeSection) ?? SECTIONS[0];

  return (
    <div className="ceremonial-layout">
      <nav className="ceremonial-nav" aria-label="Seções do cerimonial">
        {SECTIONS.map((section) => (
          <button
            key={section.id}
            type="button"
            className={
              activeSection === section.id
                ? "ceremonial-nav__item ceremonial-nav__item--active"
                : "ceremonial-nav__item"
            }
            onClick={() => setActiveSection(section.id)}
          >
            {section.title}
          </button>
        ))}
      </nav>

      <section className="ceremonial-panel admin-panel-card">
        <header className="ceremonial-panel__header">
          <h3 className="section-title">{current.title}</h3>
          <p className="section-subtitle">{current.hint}</p>
        </header>
        <SectionPanel sectionId={activeSection} value={value} onChange={onChange} />
      </section>
    </div>
  );
}
