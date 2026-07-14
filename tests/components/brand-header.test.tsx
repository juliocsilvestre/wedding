import { render, screen } from "@testing-library/react";
import { BrandHeader } from "@/components/ui/brand-header";

it("mostra o casal e a data do casamento", () => {
  render(<BrandHeader />);
  expect(screen.getByText("Thaiany & Julio")).toBeInTheDocument();
  expect(screen.getByText("17 de outubro de 2026")).toBeInTheDocument();
  expect(screen.getByAltText("Monograma T e J")).toBeInTheDocument();
});
