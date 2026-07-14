import { describe, expect, it } from "vitest";

import { projectContent } from "@/lib/access/projection";
import { EMPTY_WEDDING_CONTENT } from "@/lib/wedding/constants";

describe("projectContent", () => {
  it("nunca projeta financeiro", () => {
    const projection = projectContent(EMPTY_WEDDING_CONTENT, "ceremonial");
    expect(projection).not.toHaveProperty("finance");
  });

  it("DJ não recebe ficha ou agenda de outra banda", () => {
    const projection = projectContent(EMPTY_WEDDING_CONTENT, "dj");
    expect(projection).not.toHaveProperty("ceremonial");
    expect(projection.vendor?.key).toBe("dj");
  });

  it("cerimonial recebe ficha e cronograma completo", () => {
    const projection = projectContent(EMPTY_WEDDING_CONTENT, "ceremonial");
    expect(projection.ceremonial).toBeDefined();
    expect(projection.vendor).toBeUndefined();
  });
});
