import { renderToBuffer } from "@react-pdf/renderer";
import { describe, expect, it } from "vitest";

import { projectAdminModule } from "@/lib/access/admin-projection";
import { projectContent } from "@/lib/access/projection";
import { AccessDocument } from "@/lib/pdf/access-document";
import { EMPTY_WEDDING_CONTENT } from "@/lib/wedding/constants";
import type { WeddingContent } from "@/lib/wedding/types";

const SAMPLE_CONTENT: WeddingContent = {
  ...EMPTY_WEDDING_CONTENT,
  timeline: [
    {
      id: "tl-1",
      title: "Cerimônia",
      date: "2026-10-17",
      startsAt: "16:00",
      endsAt: "17:00",
      location: "Igreja do Morro da Conceição",
      responsible: "Cerimonial",
      description: "Entrada do casal",
      notes: "",
      audience: ["ceremonial", "churchBand"],
    },
  ],
  church: {
    notes: "Confirmar microfones",
    music: [
      {
        id: "m-1",
        moment: "Entrada da noiva",
        title: "A Thousand Years",
        artist: "Christina Perri",
        url: "",
        notes: "",
        required: true,
      },
    ],
  },
  vendors: {
    ...EMPTY_WEDDING_CONTENT.vendors,
    dj: {
      ...EMPTY_WEDDING_CONTENT.vendors.dj,
      name: "DJ João",
      contactName: "João Silva",
      contactPhone: "(21) 99999-9999",
      instructions: "Playlist na ordem do cronograma",
      music: [
        {
          id: "dj-1",
          moment: "Primeira dança",
          title: "Perfect",
          artist: "Ed Sheeran",
          url: "",
          notes: "",
          required: true,
        },
      ],
    },
  },
  ceremonial: {
    ...EMPTY_WEDDING_CONTENT.ceremonial,
    locations: "Igreja do Morro · Ballroom",
    familyNotes: "Famílias separadas no cumprimento",
    preCeremony: { firstLook: "Sim, no jardim" },
    ceremony: { entradaJuntos: "Separados" },
    protocolPhotos: ["Noivos com os pais"],
    notes: "Priorizar fotos com avós",
  },
  contacts: [
    {
      id: "c-1",
      role: "Cerimonialista",
      name: "Maria",
      phone: "(21) 98888-8888",
      email: "maria@email.com",
      visibleTo: ["ceremonial"],
    },
  ],
};

describe("AccessDocument", () => {
  it("gera PDF do DJ sem financeiro nem ficha do cortejo", async () => {
    const projection = projectContent(EMPTY_WEDDING_CONTENT, "dj");
    const buffer = await renderToBuffer(
      <AccessDocument projection={projection} generatedAt={new Date("2026-07-14T22:00:00Z")} />,
    );

    expect(buffer.byteLength).toBeGreaterThan(800);
    expect(projection).not.toHaveProperty("finance");
    expect(projection.ceremonial).toBeUndefined();
  });

  it("gera PDF completo do cerimonial com conteúdo preenchido", async () => {
    const projection = projectContent(SAMPLE_CONTENT, "ceremonial");
    const buffer = await renderToBuffer(
      <AccessDocument projection={projection} generatedAt={new Date("2026-07-14T22:00:00Z")} />,
    );

    expect(buffer.byteLength).toBeGreaterThan(3000);
    expect(projection.ceremonial?.locations).toContain("Igreja");
    expect(projection.churchBandVendor?.name).toBeTruthy();
  });

  it("gera PDF do DJ com repertório e contato", async () => {
    const projection = projectContent(SAMPLE_CONTENT, "dj");
    const buffer = await renderToBuffer(
      <AccessDocument projection={projection} generatedAt={new Date("2026-07-14T22:00:00Z")} />,
    );

    expect(buffer.byteLength).toBeGreaterThan(1500);
    expect(projection.vendor?.name).toBe("DJ João");
  });

  it("gera PDF de cronograma pelo painel admin", async () => {
    const projection = projectAdminModule(SAMPLE_CONTENT, "cronograma");
    const buffer = await renderToBuffer(
      <AccessDocument projection={projection} generatedAt={new Date("2026-07-14T22:00:00Z")} />,
    );

    expect(buffer.byteLength).toBeGreaterThan(1000);
    expect(projection.timeline).toHaveLength(1);
  });

  it("gera PDF da banda com playlist clicável", async () => {
    const content: WeddingContent = {
      ...SAMPLE_CONTENT,
      vendors: {
        ...SAMPLE_CONTENT.vendors,
        band1: {
          ...SAMPLE_CONTENT.vendors.band1,
          name: "Banda Sunset",
          playlistUrl: "https://open.spotify.com/playlist/test123",
        },
      },
    };
    const projection = projectContent(content, "band1");

    expect(projection.vendor?.playlistUrl).toBe("https://open.spotify.com/playlist/test123");

    const buffer = await renderToBuffer(
      <AccessDocument projection={projection} generatedAt={new Date("2026-07-14T22:00:00Z")} />,
    );

    expect(buffer.byteLength).toBeGreaterThan(800);
  });
});
