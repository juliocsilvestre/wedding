import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { CeremonialEditor } from "@/components/admin/ceremonial-editor";
import { EMPTY_WEDDING_CONTENT } from "@/lib/wedding/constants";

describe("CeremonialEditor", () => {
  it("organiza a ficha em seções navegáveis", () => {
    render(
      <CeremonialEditor value={EMPTY_WEDDING_CONTENT.ceremonial} onChange={() => {}} />,
    );

    expect(screen.getByRole("navigation", { name: "Seções do cerimonial" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Cortejo" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Fotos protocolares" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Comunicação" })).toBeInTheDocument();
  });
});
