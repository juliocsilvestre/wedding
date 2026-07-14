"use client";

import { CEREMONIAL_SECTIONS, PROTOCOL_PHOTO_GROUPS } from "@/lib/wedding/ceremonial-fields";
import { createId } from "@/lib/wedding/id";
import type { CeremonialProfile } from "@/lib/wedding/types";

type CeremonialEditorProps = {
  value: CeremonialProfile;
  onChange: (value: CeremonialProfile) => void;
};

function countPending(value: CeremonialProfile): number {
  let pending = 0;

  if (!value.locations.trim()) pending += 1;
  if (!value.familyNotes.trim()) pending += 1;
  if (value.procession.length === 0) pending += 1;
  if (!value.technicalSheet.trim()) pending += 1;
  if (!value.services.trim()) pending += 1;

  for (const sectionKey of ["preCeremony", "ceremony", "reception", "party"] as const) {
    const section = CEREMONIAL_SECTIONS[sectionKey];
    const answers = value[sectionKey];
    for (const field of section.fields) {
      const answer = answers[field.key];
      if (typeof answer === "string" && !answer.trim()) pending += 1;
    }
  }

  return pending;
}

export function CeremonialEditor({ value, onChange }: CeremonialEditorProps) {
  const pending = countPending(value);

  return (
    <div className="admin-section">
      <h2>Central do Cerimonial</h2>
      <p className="admin-hint">{pending} itens pendentes</p>

      <section>
        <h3>Comunicação</h3>
        <label>
          E-mails
          <input
            value={value.communication.emails.join(", ")}
            onChange={(event) =>
              onChange({
                ...value,
                communication: {
                  ...value.communication,
                  emails: event.target.value.split(",").map((item) => item.trim()).filter(Boolean),
                },
              })
            }
          />
        </label>
        <label>
          Telefones
          <input
            value={value.communication.phones.join(", ")}
            onChange={(event) =>
              onChange({
                ...value,
                communication: {
                  ...value.communication,
                  phones: event.target.value.split(",").map((item) => item.trim()).filter(Boolean),
                },
              })
            }
          />
        </label>
      </section>

      <section>
        <h3>Locais e família</h3>
        <label>
          Confirmação dos locais
          <textarea
            value={value.locations}
            onChange={(event) => onChange({ ...value, locations: event.target.value })}
          />
        </label>
        <label>
          Particularidades das relações familiares
          <textarea
            value={value.familyNotes}
            onChange={(event) => onChange({ ...value, familyNotes: event.target.value })}
          />
        </label>
      </section>

      <section>
        <h3>Cortejo e família</h3>
        {value.procession.map((member, index) => (
          <div key={member.id} className="admin-row">
            <label>
              Grupo
              <input
                value={member.group}
                onChange={(event) => {
                  const next = [...value.procession];
                  next[index] = { ...member, group: event.target.value };
                  onChange({ ...value, procession: next });
                }}
              />
            </label>
            <label>
              Nome
              <input
                value={member.name}
                onChange={(event) => {
                  const next = [...value.procession];
                  next[index] = { ...member, name: event.target.value };
                  onChange({ ...value, procession: next });
                }}
              />
            </label>
            <label>
              Idade
              <input
                value={member.age}
                onChange={(event) => {
                  const next = [...value.procession];
                  next[index] = { ...member, age: event.target.value };
                  onChange({ ...value, procession: next });
                }}
              />
            </label>
            <label>
              Responsável
              <input
                value={member.guardian}
                onChange={(event) => {
                  const next = [...value.procession];
                  next[index] = { ...member, guardian: event.target.value };
                  onChange({ ...value, procession: next });
                }}
              />
            </label>
            <label>
              Telefone
              <input
                value={member.phone}
                onChange={(event) => {
                  const next = [...value.procession];
                  next[index] = { ...member, phone: event.target.value };
                  onChange({ ...value, procession: next });
                }}
              />
            </label>
            <label>
              E-mail
              <input
                value={member.email}
                onChange={(event) => {
                  const next = [...value.procession];
                  next[index] = { ...member, email: event.target.value };
                  onChange({ ...value, procession: next });
                }}
              />
            </label>
            <label>
              Parentesco
              <input
                value={member.relationship}
                onChange={(event) => {
                  const next = [...value.procession];
                  next[index] = { ...member, relationship: event.target.value };
                  onChange({ ...value, procession: next });
                }}
              />
            </label>
            <label className="admin-checkbox">
              <input
                type="checkbox"
                checked={member.signsAtAltar}
                onChange={(event) => {
                  const next = [...value.procession];
                  next[index] = { ...member, signsAtAltar: event.target.checked };
                  onChange({ ...value, procession: next });
                }}
              />
              Assina no altar
            </label>
          </div>
        ))}
        <button
          type="button"
          className="admin-button admin-button--ghost"
          onClick={() =>
            onChange({
              ...value,
              procession: [
                ...value.procession,
                {
                  id: createId("procession"),
                  group: "",
                  name: "",
                  age: "",
                  guardian: "",
                  phone: "",
                  email: "",
                  relationship: "",
                  signsAtAltar: false,
                },
              ],
            })
          }
        >
          Adicionar integrante
        </button>
      </section>

      <section>
        <h3>Ficha técnica</h3>
        <label>
          Ficha técnica
          <textarea
            value={value.technicalSheet}
            onChange={(event) => onChange({ ...value, technicalSheet: event.target.value })}
          />
        </label>
        <label>
          Outros serviços
          <textarea
            value={value.services}
            onChange={(event) => onChange({ ...value, services: event.target.value })}
          />
        </label>
      </section>

      {Object.entries(CEREMONIAL_SECTIONS).map(([sectionKey, section]) => {
        const sectionData = value[sectionKey as "preCeremony" | "ceremony" | "reception" | "party"];

        return (
        <section key={sectionKey}>
          <h3>{section.title}</h3>
          {section.fields.map((field) => (
            <label key={field.key}>
              {field.label}
              <input
                value={String(sectionData[field.key] ?? "")}
                onChange={(event) =>
                  onChange({
                    ...value,
                    [sectionKey]: {
                      ...sectionData,
                      [field.key]: event.target.value,
                    },
                  })
                }
              />
            </label>
          ))}
        </section>
        );
      })}

      <section>
        <h3>Fotos protocolares</h3>
        {PROTOCOL_PHOTO_GROUPS.map((photo) => (
          <label key={photo} className="admin-checkbox">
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
            {photo}
          </label>
        ))}
      </section>

      <section>
        <h3>Observações</h3>
        <textarea
          value={value.notes}
          onChange={(event) => onChange({ ...value, notes: event.target.value })}
        />
      </section>
    </div>
  );
}
