import { renderToBuffer } from "@react-pdf/renderer";
import { describe, expect, it } from "vitest";

import { projectContent } from "@/lib/access/projection";
import { AccessDocument } from "@/lib/pdf/access-document";
import { EMPTY_WEDDING_CONTENT } from "@/lib/wedding/constants";

describe("AccessDocument", () => {
  it("gera PDF do DJ sem financeiro nem ficha do cortejo", async () => {
    const projection = projectContent(EMPTY_WEDDING_CONTENT, "dj");
    const buffer = await renderToBuffer(
      <AccessDocument projection={projection} generatedAt={new Date("2026-07-14T22:00:00Z")} />,
    );

    expect(buffer.byteLength).toBeGreaterThan(500);
    expect(projection).not.toHaveProperty("finance");
    expect(projection).not.toHaveProperty("ceremonial");
  });
});
