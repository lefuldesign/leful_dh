import { render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { ConceptHero, LocalStudy } from "./Concepts";
import Academy from "../academy/Academy";
import type { ReactNode } from "react";
vi.mock("@/lib/legacy-router", () => ({
  Link: ({ to, children }: { to: string; children: ReactNode }) => <a href={to}>{children}</a>,
}));
it.each(["a", "b", "c"] as const)(
  "mantém o conteúdo e a comparação na composição %s",
  (variant) => {
    const { container } = render(
      <ConceptHero variant={variant}>
        <h1>Uma casa de projetos</h1>
      </ConceptHero>,
    );
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(container.querySelector("a[aria-current=page]")).toHaveAttribute(
      "href",
      "/?composicao=" + variant,
    );
    expect(container.querySelector(".vx-art svg")).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByText("Base 2.0")).toHaveAttribute("href", "/");
  },
);
it("mostra a Home de referência por padrão", () => {
  render(<LocalStudy original={<p>Base</p>}>Prévia</LocalStudy>);
  expect(screen.getByText("Base")).toBeTruthy();
  expect(screen.queryByText("Prévia")).toBeNull();
});
it("os cinco caminhos e os atalhos da abertura têm destinos locais", () => {
  const { container } = render(<Academy courses={[]} content={{}} />);
  const links = container.querySelectorAll(".ac-index a,.ac-hero a");
  expect(links).toHaveLength(7);
  links.forEach((a) => expect(container.querySelector(a.getAttribute("href")!)).toBeTruthy());
  expect(container.querySelector(".vx-flight")).toHaveAttribute("aria-hidden", "true");
});
