import { EMPTY_WEDDING_CONTENT } from "@/lib/wedding/constants";
import { weddingContentSchema } from "@/lib/wedding/schema";

const addTimelineItem = (
  startsAt: string,
  endsAt: string,
): typeof EMPTY_WEDDING_CONTENT => {
  const input = structuredClone(EMPTY_WEDDING_CONTENT);
  input.timeline.push({
    id: "entrada",
    title: "Entrada",
    date: "2026-10-17",
    startsAt,
    endsAt,
    location: "Ballroom",
    responsible: "Cerimonial",
    description: "",
    notes: "",
    audience: ["ceremonial", "dj", "band1", "band2"],
  });

  return input;
};

it("aceita a estrutura inicial do casamento", () => {
  expect(weddingContentSchema.parse(EMPTY_WEDDING_CONTENT).couple.names).toBe(
    "Thaiany & Julio",
  );
});

it("rejeita cronograma com término anterior ao início", () => {
  const input = addTimelineItem("20:00", "19:00");

  expect(() => weddingContentSchema.parse(input)).toThrow("Horário final");
});

it("rejeita horários fora do formato HH:mm", () => {
  const input = addTimelineItem("9:00", "10:00");

  expect(() => weddingContentSchema.parse(input)).toThrow(
    "Horário deve estar no formato HH:mm",
  );
});

it("aceita intervalo válido com horários normalizados", () => {
  const input = addTimelineItem("09:59", "10:00");

  expect(weddingContentSchema.parse(input).timeline[0]).toMatchObject({
    startsAt: "09:59",
    endsAt: "10:00",
  });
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

it("aceita playlist vazia ou URL válida nas bandas", () => {
  const input = structuredClone(EMPTY_WEDDING_CONTENT);
  input.vendors.band1.playlistUrl = "https://open.spotify.com/playlist/abc123";

  expect(weddingContentSchema.parse(input).vendors.band1.playlistUrl).toBe(
    "https://open.spotify.com/playlist/abc123",
  );
  expect(
    weddingContentSchema.parse(EMPTY_WEDDING_CONTENT).vendors.band1.playlistUrl,
  ).toBe("");
});

it("normaliza link do Spotify sem https", () => {
  const input = structuredClone(EMPTY_WEDDING_CONTENT);
  input.vendors.band1.playlistUrl = "open.spotify.com/playlist/abc123?si=xyz";

  expect(weddingContentSchema.parse(input).vendors.band1.playlistUrl).toBe(
    "https://open.spotify.com/playlist/abc123?si=xyz",
  );
});

it("normaliza URI spotify:playlist", () => {
  const input = structuredClone(EMPTY_WEDDING_CONTENT);
  input.vendors.band2.playlistUrl = "spotify:playlist:abc123";

  expect(weddingContentSchema.parse(input).vendors.band2.playlistUrl).toBe(
    "https://open.spotify.com/playlist/abc123",
  );
});

it("rejeita playlist com URL inválida", () => {
  const input = structuredClone(EMPTY_WEDDING_CONTENT);
  input.vendors.band2.playlistUrl = "spotify-invalido";

  expect(() => weddingContentSchema.parse(input)).toThrow("Link inválido");
});

it("rejeita valores financeiros negativos", () => {
  const input = structuredClone(EMPTY_WEDDING_CONTENT);
  input.finance.suppliers[0].total = -1;

  expect(() => weddingContentSchema.parse(input)).toThrow(
    "Valor financeiro não pode ser negativo",
  );
});

it("rejeita pagamento acima do valor total", () => {
  const input = structuredClone(EMPTY_WEDDING_CONTENT);
  input.finance.suppliers[0].total = 100;
  input.finance.suppliers[0].paid = 101;

  expect(() => weddingContentSchema.parse(input)).toThrow(
    "Valor pago não pode exceder o total",
  );
});
