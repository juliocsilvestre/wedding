import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { EditorForm } from "@/components/admin/editor-form";
import { EMPTY_WEDDING_CONTENT } from "@/lib/wedding/constants";

describe("EditorForm", () => {
  it("mantém o valor digitado quando o salvamento falha", async () => {
    const user = userEvent.setup();

    render(
      <EditorForm
        initialContent={EMPTY_WEDDING_CONTENT}
        initialLinks={[]}
        saveAction={async () => ({ ok: false, error: "Falha ao salvar" })}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Igreja" }));

    const field = screen.getByLabelText("Observações da igreja");
    await user.type(field, "Confirmar microfones");
    await user.click(screen.getByRole("button", { name: "Salvar alterações" }));

    expect(field).toHaveValue("Confirmar microfones");
    expect(await screen.findByText("Falha ao salvar")).toBeInTheDocument();
  });
});
