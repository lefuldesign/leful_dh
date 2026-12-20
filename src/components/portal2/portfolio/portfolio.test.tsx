import { render, fireEvent, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import type { ReactNode } from "react";
import { ids, projectsFrom, reviewed } from "./catalog";
import { Portfolio, ProjectDetail, ProjectCard } from "./Portfolio";
import { findCatalogItem } from "@/lib/catalog-navigation";
vi.mock("@/lib/legacy-router", () => ({
  Link: ({
    to,
    children,
    state,
    ...props
  }: {
    to: string;
    children: ReactNode;
    state?: { assunto: string };
  }) => (
    <a href={to} data-topic={state?.assunto} {...props}>
      {children}
    </a>
  ),
}));
const row = (id: string) => ({
  id,
  content: {
    title: "Título atual",
    client: "Cliente privado",
    image: "https://example.org/privado.jpg",
    description: "Descrição não revisada",
  },
  section: "projects",
  restricted: false,
  published: true,
});
const projects = reviewed(projectsFrom(Object.values(ids).map(row)));
const cadux = projects.find((p) => p.id === ids.cadux)!;
describe("Portfólio público", () => {
  it("exige publicação e ausência explícita de restrição antes de resolver ficha", () => {
    const entries = projectsFrom([
      { ...row(ids.cadux), restricted: true },
      { ...row(ids.game), published: false },
      { ...row(ids.coin), section: "pageCopy" },
    ]);
    expect(entries.size).toBe(0);
  });
  it("classifica uma única vez sem atribuir titularidade nem liberar Place Be", () => {
    const entries = projectsFrom([row(ids.cadux), row(ids.cadux), row(ids.place), row("novo")]);
    expect(entries.get(ids.place)).toBeNull();
    expect(entries.get("novo")).toBeNull();
    expect(reviewed(entries)).toHaveLength(1);
    expect(cadux.category).toBe("method");
    expect(projects.some((p) => p.category === "product")).toBe(false);
  });
  it("mantém ID em endereço anterior e atualizado", () => {
    expect(cadux.url).toBe("/projetos/titulo-atual--" + ids.cadux);
    expect(findCatalogItem(projects, "anterior--" + ids.cadux)).toEqual(cadux);
  });
  it("anuncia vazio e permite mudar o filtro", () => {
    const select = vi.fn();
    render(<Portfolio active="product" projects={projects} select={select} />);
    expect(screen.getByRole("status")).toHaveTextContent("Nenhum");
    expect(screen.getByRole("button", { name: "Produtos próprios" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    fireEvent.click(screen.getByRole("button", { name: "Todos" }));
    expect(select).toHaveBeenCalledWith("all");
  });
  it("omite dados brutos, seções vazias e relações removidas", () => {
    render(<ProjectDetail project={cadux} projects={[cadux]} />);
    expect(document.body).not.toHaveTextContent(
      /Cliente privado|Descrição não revisada|Créditos|Jornada da Experiência|Jornada da Acessibilidade/,
    );
    expect(document.body.innerHTML).not.toContain("privado.jpg");
    expect(screen.getByRole("link", { name: /Consultar publicações/ })).toHaveAttribute(
      "href",
      "/academy#publicacoes",
    );
    expect(screen.getByText(/Conversar sobre/)).toHaveAttribute("data-topic", "CADUX");
  });
  it("mantém identificação e link após falha gráfica", () => {
    const { container } = render(<ProjectCard project={cadux} />);
    const image = container.querySelector("img")!;
    expect(image.alt).toBe("");
    fireEvent.error(image);
    expect(container.querySelector("img")).toBeNull();
    expect(screen.getByRole("link", { name: "CADUX" })).toHaveAttribute("href", cadux.url);
  });
  it("separa a dinâmica do jogo independente", () => {
    render(<ProjectDetail project={cadux} projects={projects} />);
    expect(
      screen.getByRole("link", { name: /Jornada da Acessibilidade/ }).getAttribute("href"),
    ).toContain(ids.game);
    expect(document.body).not.toHaveTextContent("Jornada da Experiência");
  });
  it("não promove fichas sem autorização", () => {
    render(<Portfolio active="all" projects={projects} select={vi.fn()} />);
    expect(screen.queryByText("Projetos em destaque")).toBeNull();
    expect(screen.getAllByRole("article")).toHaveLength(projects.length);
  });
});
