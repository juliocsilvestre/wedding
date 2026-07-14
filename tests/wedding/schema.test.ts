import { EMPTY_WEDDING_CONTENT } from "@/lib/wedding/constants";
import { weddingContentSchema } from "@/lib/wedding/schema";

it("aceita a estrutura inicial do casamento", () => {
  expect(weddingContentSchema.parse(EMPTY_WEDDING_CONTENT).couple.names).toBe(
    "Thaiany & Julio",
  );
});

it("rejeita cronograma com término anterior ao início", () => {
  const input = structuredClone(EMPTY_WEDDING_CONTENT);
  input.timeline.push({
    id: "entrada",
    title: "Entrada",
    date: "2026-10-17",
    startsAt: "20:00",
    endsAt: "19:00",
    location: "Ballroom",
    responsible: "Cerimonial",
    description: "",
    notes: "",
    audience: ["ceremonial", "dj", "band1", "band2"],
  });

  expect(() => weddingContentSchema.parse(input)).toThrow("Horário final");
});

it("rejeita link musical inválido", () => {
  const input = structuredClone(EMPTY_WEDDING_CONTENT);
  input.vendors.dj.music.push({
    id: "m1",
    moment: "Entrada",
    title: "Música",
    artist: "Artista",
    url: "sem-url",
    notes: "",
    required: true,
  });

  expect(() => weddingContentSchema.parse(input)).toThrow();
});
