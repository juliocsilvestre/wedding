import { describe, expect, it } from "vitest";

import {
  getAdminPdfFilename,
  projectAdminModule,
} from "@/lib/access/admin-projection";
import { EMPTY_WEDDING_CONTENT } from "@/lib/wedding/constants";

describe("projectAdminModule", () => {
  it("exporta cronograma sem contatos", () => {
    const content = {
      ...EMPTY_WEDDING_CONTENT,
      timeline: [
        {
          id: "timeline-1",
          title: "Cerimônia",
          date: "2026-10-17",
          startsAt: "16:00",
          endsAt: "17:00",
          location: "Igreja",
          responsible: "",
          description: "",
          notes: "",
          audience: ["ceremonial"],
        },
      ],
    };

    const projection = projectAdminModule(content, "cronograma");
    expect(projection.timeline).toHaveLength(1);
    expect(projection.contacts).toEqual([]);
  });

  it("exporta contatos sem cronograma", () => {
    const projection = projectAdminModule(EMPTY_WEDDING_CONTENT, "contatos");
    expect(projection.timeline).toEqual([]);
    expect(projection.contacts).toEqual(EMPTY_WEDDING_CONTENT.contacts);
  });

  it("usa nome customizado da atração no PDF do DJ", () => {
    const content = {
      ...EMPTY_WEDDING_CONTENT,
      vendors: {
        ...EMPTY_WEDDING_CONTENT.vendors,
        dj: {
          ...EMPTY_WEDDING_CONTENT.vendors.dj,
          name: "DJ João Silva",
        },
      },
    };

    const projection = projectAdminModule(content, "dj");
    expect(projection.vendor?.name).toBe("DJ João Silva");
  });
});

describe("getAdminPdfFilename", () => {
  it("inclui nome customizado da banda no arquivo", () => {
    const content = {
      ...EMPTY_WEDDING_CONTENT,
      vendors: {
        ...EMPTY_WEDDING_CONTENT.vendors,
        band1: {
          ...EMPTY_WEDDING_CONTENT.vendors.band1,
          name: "Banda Sunset",
        },
      },
    };

    expect(getAdminPdfFilename(content, "band1")).toBe(
      "casamento-thaiany-e-julio-banda-sunset.pdf",
    );
  });
});
