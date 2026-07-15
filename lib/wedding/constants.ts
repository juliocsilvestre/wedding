import type { VendorPlan, WeddingContent } from "@/lib/wedding/types";

export const WEDDING_SLUG = "thaiany-julio";

const emptyVendorPlan = (name: string): VendorPlan => ({
  name,
  contactName: "",
  contactPhone: "",
  schedule: [],
  music: [],
  forbiddenSongs: [],
  instructions: "",
  playlistUrl: "",
});

export const EMPTY_WEDDING_CONTENT: WeddingContent = {
  couple: {
    names: "Thaiany & Julio",
    weddingDate: "2026-10-17",
    church: "Igreja do Morro da Conceição",
    reception: "Ballroom",
  },
  timeline: [],
  church: {
    music: [],
    notes: "",
  },
  vendors: {
    churchBand: emptyVendorPlan("Banda da Igreja"),
    dj: emptyVendorPlan("DJ da Casa"),
    band1: emptyVendorPlan("1ª Banda"),
    band2: emptyVendorPlan("2ª Banda"),
  },
  ceremonial: {
    communication: {
      emails: [],
      phones: [],
    },
    locations: "",
    familyNotes: "",
    procession: [],
    technicalSheet: "",
    services: "",
    preCeremony: {},
    ceremony: {},
    reception: {},
    party: {},
    protocolPhotos: [],
    notes: "",
  },
  contacts: [],
  finance: {
    suppliers: [
      {
        id: "church-band",
        name: "Banda da Igreja",
        total: 0,
        paid: 0,
        dueDate: "",
      },
      {
        id: "dj",
        name: "DJ da Casa",
        total: 0,
        paid: 0,
        dueDate: "",
      },
      {
        id: "band-1",
        name: "1ª Banda",
        total: 0,
        paid: 0,
        dueDate: "",
      },
      {
        id: "band-2",
        name: "2ª Banda",
        total: 0,
        paid: 0,
        dueDate: "",
      },
    ],
    bankNotes: "",
  },
};
