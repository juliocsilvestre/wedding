import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { CeremonialEditor } from "@/components/admin/ceremonial-editor";
import { EMPTY_WEDDING_CONTENT } from "@/lib/wedding/constants";

describe("CeremonialEditor", () => {
  it("organiza a ficha e informa perguntas pendentes", () => {
    render(
      <CeremonialEditor value={EMPTY_WEDDING_CONTENT.ceremonial} onChange={() => {}} />,
    );

    expect(screen.getByRole("heading", { name: "Cortejo e família" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Fotos protocolares" })).toBeInTheDocument();
    expect(screen.getByText(/itens pendentes/i)).toBeInTheDocument();
  });
});
