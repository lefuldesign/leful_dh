import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Link } from "@/lib/legacy-router";
describe("Destinos da mesma página", () => {
  it("mantém uma chamada de seção na página atual, sem redirecionar ao início do site", () => {
    render(<Link to="#metodologia">Ver metodologia</Link>);
    expect(screen.getByRole("link", { name: "Ver metodologia" })).toHaveAttribute(
      "href",
      "#metodologia",
    );
  });
});
