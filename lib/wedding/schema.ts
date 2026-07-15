import { z } from "zod";

import type { WeddingContent } from "@/lib/wedding/types";
import { isValidExternalUrl, normalizeExternalUrl } from "@/lib/wedding/normalize-url";

const optionalUrlSchema = z
  .string()
  .default("")
  .transform((value) => normalizeExternalUrl(value))
  .refine((value) => isValidExternalUrl(value), {
    message: "Link inválido. Cole a URL completa (ex.: https://open.spotify.com/playlist/...).",
  });

const accessRoleSchema = z.enum([
  "ceremonial",
  "churchBand",
  "dj",
  "band1",
  "band2",
]);

const TIME_PATTERN = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
const timeSchema = z.string().refine(
  (time) => time === "" || TIME_PATTERN.test(time),
  "Horário deve estar no formato HH:mm",
);

const timeToMinutes = (time: string): number => {
  const [hours, minutes] = time.split(":").map(Number);

  return hours * 60 + minutes;
};

const timelineItemSchema = z
  .object({
    id: z.string(),
    title: z.string(),
    date: z.string(),
    startsAt: timeSchema,
    endsAt: timeSchema,
    location: z.string(),
    responsible: z.string(),
    description: z.string(),
    notes: z.string(),
    audience: z.array(accessRoleSchema),
  })
  .refine(({ startsAt, endsAt }) => {
    if (
      startsAt === "" ||
      endsAt === "" ||
      !TIME_PATTERN.test(startsAt) ||
      !TIME_PATTERN.test(endsAt)
    ) {
      return true;
    }

    return timeToMinutes(endsAt) > timeToMinutes(startsAt);
  }, {
      message: "Horário final deve ser posterior ao inicial",
      path: ["endsAt"],
  });

const musicItemSchema = z.object({
  id: z.string(),
  moment: z.string(),
  title: z.string(),
  artist: z.string(),
  url: optionalUrlSchema,
  notes: z.string(),
  required: z.boolean(),
});

const vendorPlanSchema = z.object({
  name: z.string(),
  contactName: z.string(),
  contactPhone: z.string(),
  schedule: z.array(timelineItemSchema),
  music: z.array(musicItemSchema),
  forbiddenSongs: z.array(z.string()),
  instructions: z.string(),
  playlistUrl: optionalUrlSchema,
});

const ceremonialProfileSchema = z.object({
  communication: z.object({
    emails: z.array(z.string()),
    phones: z.array(z.string()),
  }),
  locations: z.string(),
  familyNotes: z.string(),
  procession: z.array(
    z.object({
      id: z.string(),
      group: z.string(),
      name: z.string(),
      age: z.string(),
      guardian: z.string(),
      phone: z.string(),
      email: z.string(),
      relationship: z.string(),
      signsAtAltar: z.boolean(),
    }),
  ),
  technicalSheet: z.string(),
  services: z.string(),
  preCeremony: z.record(z.string(), z.union([z.string(), z.boolean()])),
  ceremony: z.record(z.string(), z.union([z.string(), z.boolean()])),
  reception: z.record(z.string(), z.union([z.string(), z.boolean()])),
  party: z.record(z.string(), z.union([z.string(), z.boolean()])),
  protocolPhotos: z.array(z.string()),
  notes: z.string(),
});

const supplierSchema = z
  .object({
    id: z.string(),
    name: z.string(),
    total: z.number().min(0, "Valor financeiro não pode ser negativo"),
    paid: z.number().min(0, "Valor financeiro não pode ser negativo"),
    dueDate: z.string(),
  })
  .refine(({ paid, total }) => paid <= total, {
    message: "Valor pago não pode exceder o total",
    path: ["paid"],
  });

export const weddingContentSchema: z.ZodType<WeddingContent> = z.object({
  couple: z.object({
    names: z.string(),
    weddingDate: z.string(),
    church: z.string(),
    reception: z.string(),
  }),
  timeline: z.array(timelineItemSchema),
  church: z.object({
    music: z.array(musicItemSchema),
    notes: z.string(),
  }),
  vendors: z.object({
    churchBand: vendorPlanSchema,
    dj: vendorPlanSchema,
    band1: vendorPlanSchema,
    band2: vendorPlanSchema,
  }),
  ceremonial: ceremonialProfileSchema,
  contacts: z.array(
    z.object({
      id: z.string(),
      role: z.string(),
      name: z.string(),
      phone: z.string(),
      email: z.string(),
      visibleTo: z.array(accessRoleSchema),
    }),
  ),
  finance: z.object({
    suppliers: z.array(supplierSchema),
    bankNotes: z.string(),
  }),
});
