import { render, fireEvent, screen } from "@testing-library/react";
import { it, expect, vi, afterEach } from "vitest";
import { QueryClient } from "@tanstack/react-query";
import { EditorialEditor } from "./EditorialEditor";
import { editorialValues } from "@/lib/editorial";
import { saveContentSchema, validateContent } from "@/lib/content-validation";
import { requireContentAdmin, updatePageTexts, listContent } from "@/lib/content.server";
import Home from "../portal2/Home";
import Academy from "../portal2/academy/Academy";
import { mediaUses, refreshContent } from "@/lib/editorial-support";
import { groupsFor } from "../portal2/topics";
import { BrandImage } from "@/legacy/components/BrandImage";
import type { ReactNode } from "react";
vi.mock("@/lib/legacy-router", () => ({
  Link: ({ to, children }: { to: string; children: ReactNode }) => <a href={to}>{children}</a>,
}));
afterEach(() => vi.restoreAllMocks());
const id = "00000000-0000-4000-8000-000000000001";
it.each(["home", "academy"] as const)("edita, confirma e relê a página %s", async (page) => {
  const onSave = vi.fn();
  const editor = render(
    <EditorialEditor
      page={page}
      content={{}}
      busy={false}
      error=""
      onCancel={() => {}}
      onSave={onSave}
    />,
  );
  fireEvent.change(screen.getByLabelText(/^Título( principal)? \*/), {
    target: { value: "Projeto sintético" },
  });
  fireEvent.click(screen.getByText("Pré-visualizar"));
  expect(onSave).not.toHaveBeenCalled();
  vi.spyOn(window, "confirm").mockReturnValueOnce(false).mockReturnValueOnce(true);
  fireEvent.click(screen.getByText("Publicar alterações"));
  expect(onSave).not.toHaveBeenCalled();
  fireEvent.click(screen.getByText("Publicar alterações"));
  const data = saveContentSchema.parse({
    id,
    page,
    section: "pageCopy",
    position: 0,
    published: true,
    content: {
      ...(page === "academy"
        ? {
            text_006: "#publicacoes",
            text_008: "#workshops",
            text_040: "https://example.org/qa",
            text_051: "/contato",
            text_053: "/sobre",
          }
        : {}),
      ...onSave.mock.calls[0]![0],
    },
  });
  let content = {};
  const chain = {
    update: (row: { content: object }) => {
      content = row.content;
      return chain;
    },
    eq: () => chain,
    select: () => chain,
    single: () => ({ data: { id, content } }),
    order: () => chain,
    data: [],
  };
  const client = { from: () => chain } as never;
  await updatePageTexts(client, page, id, data.content as never);
  const rows = await listContent(client, page, true);
  editor.unmount();
  const saved = rows[0]!.content as Record<string, string>;
  render(
    page === "home" ? (
      <Home pageText={saved} />
    ) : (
      <Academy courses={[]} content={{ pageCopy: [saved] }} />
    ),
  );
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Projeto sintético");
});
it("preserva fragmentos personalizados, CTA e visibilidade", () => {
  const values = editorialValues("home", {
    text_002: "Equipe QA",
    text_058: "/sobre",
    show3: "não",
  });
  expect(values.copy1).toContain("Equipe QA");
  render(<Home pageText={values} />);
  expect(screen.getByText("Conhecer os serviços")).toHaveAttribute("href", "/sobre");
  expect(screen.queryByText("Conhecer o portfólio")).toBeNull();
});
it.each([
  { copy1: " " },
  { copy1: "<b>HTML</b>" },
  { url58: "//fora" },
  { url58: "javascript:void(0)" },
  { show4: "talvez" },
])("recusa conteúdo inválido %o", (obj) => {
  expect(() => validateContent("home", "pageCopy", obj)).toThrow();
});
it.each([true, false, null])("exige resultado afirmativo de has_role (%s)", async (data) => {
  const result = requireContentAdmin({ rpc: () => ({ data, error: data === null }) } as never, id);
  if (data) await expect(result).resolves.toBeUndefined();
  else await expect(result).rejects.toThrow("administradores");
});
it("mantém erro de gravação explícito", async () => {
  const c = { update: () => c, eq: () => c, select: () => c, single: () => ({ error: true }) };
  await expect(updatePageTexts({ from: () => c } as never, "home", id, {})).rejects.toThrow(
    "salvar",
  );
});
it("aplica ordem e filtros de publicação e reserva na consulta", async () => {
  const events: string[] = [];
  const c = {
    order: (k: string) => {
      events.push(k);
      return c;
    },
    select: () => c,
    eq: (k: string, v: boolean) => {
      events.push(k + v);
      return c;
    },
    single: () => ({ data: { id } }),
    data: [],
  };
  await listContent({ from: () => c } as never, "projetos", true);
  expect(events.slice(0, 5)).toEqual([
    "position",
    "created_at",
    "id",
    "publishedtrue",
    "restrictedfalse",
  ]);
});
it("invalida as duas leituras sem afetar outra página", async () => {
  const q = new QueryClient();
  for (const key of ["admin-content", "public-content"]) q.setQueryData([key, "home"], 1);
  q.setQueryData(["public-content", "academy"], 1);
  await refreshContent(q, "home");
  for (const key of ["admin-content", "public-content"])
    expect(q.getQueryState([key, "home"])?.isInvalidated).toBe(true);
  expect(q.getQueryState(["public-content", "academy"])?.isInvalidated).toBe(false);
});
it("identifica uso aninhado e ausência de imagem", () => {
  expect(
    mediaUses("/api/public/media/x.jpg", { cursos: [{ a: "/api/public/media/x.jpg" }], home: {} }),
  ).toEqual(["cursos"]);
  render(<BrandImage alt="Capa" src="/exemplo.jpg" />);
  fireEvent.error(screen.getByRole("img"));
  expect(screen.getByRole("img")).toHaveAccessibleName(/indisponível/);
});
it("classifica sem depender do título e exige alternativa", () => {
  expect(groupsFor({ category: "Preparar a equipe" })).toEqual([4]);
  expect(() =>
    validateContent("servicos", "areasAtuacaoData", {
      cover: "https://example.org/x.jpg",
      titulo: "QA",
      descricao: "QA",
      icone: "FaCode",
      cta: { texto: "QA", link: "/contato" },
    }),
  ).toThrow("Descreva a imagem");
});

it("recusa reserva ou rascunho em textos sempre públicos", () => {
  const base = { page: "home", section: "pageCopy", id, content: {}, position: 0, published: true };
  expect(() => saveContentSchema.parse({ ...base, restricted: true })).toThrow("reservado");
  expect(() => saveContentSchema.parse({ ...base, published: false })).toThrow(
    "publicação explícita",
  );
});
it("retira da consulta pública sem apagar o registro de serviço", async () => {
  const row = { section: "areasAtuacaoData", id, content: { titulo: "QA" }, published: true };
  const client = {
    from: (table: string) => {
      const filters: Record<string, unknown> = {};
      const q = {
        select: () => q,
        eq: (key: string, value: unknown) => {
          filters[key] = value;
          return q;
        },
        order: () => q,
        single: () => ({ data: { id: "texts", content: {} } }),
        get data() {
          return table === "servicos" &&
            (!("published" in filters) || row.published === filters["published"])
            ? [row]
            : [];
        },
      };
      return q;
    },
  } as never;
  const ids = async (publicOnly: boolean) =>
    (await listContent(client, "servicos", publicOnly)).map((r) => r.id);
  expect(await ids(true)).toContain(id);
  row.published = false;
  expect(await ids(true)).not.toContain(id);
  expect(await ids(false)).toContain(id);
});
