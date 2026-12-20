import { render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import Home from "../Home";
import { renderToString } from "react-dom/server";
import Academy from "../academy/Academy";
import type { ReactNode } from "react";
vi.mock("@/lib/legacy-router", () => ({
  Link: ({ to, children }: { to: string; children: ReactNode }) => <a href={to}>{children}</a>,
}));
it("entrega Essência já no HTML do servidor", () => {
  const html = renderToString(<Home pageText={{}} />);
  expect(html).toContain("ess-blue");
  expect(html).not.toMatch(/vx-switch|composicao=|Estudo local/);
});
it("separa a arte decorativa do título institucional", () => {
  const { container } = render(<Home pageText={{}} />);
  expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  expect(container.querySelector(".vx-art svg")).toHaveAttribute("aria-hidden", "true");
});
it("preserva a edição de texto e destino da chamada", () => {
  render(<Home pageText={{ text_059: "Ver soluções", text_058: "/servicos#lista" }} />);
  expect(screen.getByRole("link", { name: "Ver soluções" })).toHaveAttribute(
    "href",
    "/servicos#lista",
  );
});
it("apresenta as áreas da Academy e o caminho para a metodologia", () => {
  const { container } = render(<Academy courses={[]} content={{}} />);
  expect(container.querySelector(".ac-hero")).toHaveTextContent(
    /design, tecnologia e educação.*pesquisas.*conhecimento/i,
  );
  expect(screen.getByRole("link", { name: "Conhecer a metodologia" })).toHaveAttribute(
    "href",
    "#metodologia",
  );
});
it("os cinco caminhos e os atalhos da abertura têm destinos locais", () => {
  const { container } = render(<Academy courses={[]} content={{}} />);
  const links = container.querySelectorAll(".ac-index a,.ac-hero a");
  expect(links).toHaveLength(7);
  links.forEach((a) => expect(container.querySelector(a.getAttribute("href")!)).toBeTruthy());
  expect(container.querySelector(".vx-flight")).toHaveAttribute("aria-hidden", "true");
});
