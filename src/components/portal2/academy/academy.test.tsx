import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import type { ReactNode } from "react";
import type { Course } from "@/lib/course-validation";
import inclusive from "../../../../.lovable/content/design-inclusivo.json";
import Academy from "./Academy";
import { CourseLanding, CourseUnitPage } from "./Course";
import { game, lessonMinutes, status, neutral, root, program, pilot } from "./catalog";
vi.mock("@/lib/legacy-router", () => ({
  Link: ({ to, children }: { to: string; children: ReactNode }) => <a href={to}>{children}</a>,
}));
const c = {
  id: "a",
  slug: pilot,
  title: "Janelas",
  published: true,
  hours: 40,
  units: ["um", "dois"].map((slug) => ({
    slug,
    title: slug,
    id: slug,
    objectives: [],
    topics: [],
    activities: [],
    lessons: [{ id: "l", kind: "text", title: "Tema", body: "", duration: "45 min" }],
  })),
} as unknown as Course;
function catalog() {
  return render(
    <Academy
      courses={[c, { ...c, id: "priv", published: false, title: "Rascunho" }]}
      content={{
        workshops: [{ id: "w", titulo: "Jornada da Acessibilidade" }],
        publicacoes: [
          {
            id: "p",
            titulo: "Janelas",
            link: "https://lamid.paginas.ufsc.br/janelas-para-o-futuro/",
            private_notes: "privado",
          },
        ],
      }}
    />,
  );
}
describe("Academy pública", () => {
  it("classifica apenas o simulador como jogo", () => {
    expect(game({ titulo: "Simulador Gamificado 'Jornada da Acessibilidade'" })).toBe(true);
    expect(game({ titulo: "Workshop CADUX" })).toBe(false);
  });
  it("publicação não implica matrícula", () => {
    expect(status({ ...c, units: [] })).toBe(neutral);
    expect(status(c)).toBe(program);
    expect(catalog().container.textContent).not.toMatch(/inscrições abertas|certificado/i);
  });
  it("mantém URLs dos demais cursos e publicações", () => {
    const { container } = catalog();
    for (const path of [
      "/academy/gestao-do-conhecimento",
      "/academy/artigowebagentica",
    ])
      expect(container.querySelector('a[href="' + path + '"]')).toBeTruthy();
  });
  it("apresenta uma só ficha para a nova edição de Design Inclusivo", () => {
    const course = { ...inclusive.course, units: [] };
    render(<Academy courses={[c, course]} content={{}} />);
    expect(screen.getAllByRole("heading", { name: course.title })).toHaveLength(1);
    expect(screen.getByRole("link", { name: `Consultar ${course.title}` })).toHaveAttribute(
      "href", `/academy/cursos/${course.slug}`,
    );
    expect(screen.queryByText("Ver programa de design inclusivo")).toBeNull();
  });
  it("separa jogo aberto de consulta CADUX", () => {
    catalog();
    expect(screen.getByText("Abrir Jornada da Experiência").getAttribute("href")).toBe(
      "/jornada-da-experiencia",
    );
    expect(screen.getByText(/Consultar participação/).getAttribute("href")).toBe("/contato");
  });
  it("distingue livro e curso", () => {
    const { container } = catalog();
    expect(container.querySelector("#publicacoes article")?.textContent).toContain("ISBN");
    expect(container.querySelector("#cursos a")?.getAttribute("href")).toBe(root(c));
  });
  it("omite rascunho e campos alheios à ficha", () => {
    expect(catalog().container.textContent).not.toMatch(/privado|Rascunho/);
  });
  it("mantém os slugs e a volta", () => {
    const { rerender } = render(<CourseLanding course={c} />);
    expect(screen.getByText("um").getAttribute("href")).toBe(root(c) + "/um");
    rerender(<CourseUnitPage course={c} unit={c.units[0]!} />);
    expect(screen.getByText(/Próxima unidade/).getAttribute("href")).toBe(root(c) + "/dois");
    expect(screen.getByText(/← Janelas/).getAttribute("href")).toBe(root(c));
  });
  it("sinaliza ausência sem criar mídia", () => {
    const { container } = render(<CourseUnitPage course={c} unit={c.units[0]!} />);
    expect(container.textContent).toContain("Recurso ainda não publicado");
    expect(container.querySelector("video,audio,iframe")).toBeNull();
  });
  it("soma apenas tempos interpretáveis", () => {
    expect(lessonMinutes(c)).toBe(90);
    const copy = structuredClone(c);
    copy.units[0]!.lessons[0]!.duration = "A definir";
    expect(lessonMinutes(copy)).toBeNull();
  });
});
