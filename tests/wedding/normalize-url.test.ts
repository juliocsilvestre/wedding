import { describe, expect, it } from "vitest";

import { isValidExternalUrl, normalizeExternalUrl } from "@/lib/wedding/normalize-url";

describe("normalizeExternalUrl", () => {
  it("mantém URL https válida", () => {
    expect(normalizeExternalUrl("https://open.spotify.com/playlist/abc")).toBe(
      "https://open.spotify.com/playlist/abc",
    );
  });

  it("adiciona https em links do Spotify sem protocolo", () => {
    expect(normalizeExternalUrl("open.spotify.com/playlist/abc?si=xyz")).toBe(
      "https://open.spotify.com/playlist/abc?si=xyz",
    );
  });

  it("converte URI spotify:playlist", () => {
    expect(normalizeExternalUrl("spotify:playlist:abc123")).toBe(
      "https://open.spotify.com/playlist/abc123",
    );
  });

  it("aceita vazio", () => {
    expect(normalizeExternalUrl("   ")).toBe("");
    expect(isValidExternalUrl("")).toBe(true);
  });
});
