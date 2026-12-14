import { describe, it, expect, vi } from "vitest";
import { contentConfig, type ContentPage } from "@/lib/content-config";
import { isSafeLink, validateContent, saveContentSchema } from "@/lib/content-validation";
import { listContent, requireContentAdmin, updatePageTexts } from "@/lib/content.server";
import { getSafeRedirect } from "@/lib/auth";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

describe("Conteúdos editoriais", () => {
  it.each(["servicos", "projetos", "academy"] as ContentPage[])(
    "aceita criação e edição de %s com campos próprios",
    (page) => {
      const section =
        page === "servicos" ? "areasAtuacaoData" : page === "projetos" ? "projects" : "publicacoes";
      const content =
        page === "servicos"
          ? {
              titulo: "Novo serviço",
              icone: "FaCode",
              entregaveis: ["Protótipo"],
              metricas: [],
              cta: { texto: "Conversar", link: "/contato" },
            }
          : page === "projetos"
            ? {
                title: "Novo projeto",
                tagColor: "#009FE3",
                deliverables: ["Pesquisa"],
                linkInterno: "/projetos",
              }
            : { titulo: "Novo livro", tipo: "Livro", link: "https://leful.com.br/livro" };
      const saved = saveContentSchema.parse({
        page,
        section,
        content,
        position: 10,
        published: false,
      });
      expect(saved.published).toBe(false);
      expect(saved.content[contentConfig[page].sections[section]!.titleKey]).toBe(
        page === "servicos" ? "Novo serviço" : page === "projetos" ? "Novo projeto" : "Novo livro",
      );
      expect(saveContentSchema.parse({ ...saved, published: true }).published).toBe(true);
    },
  );
  it("não permite blocos de outra página", () =>
    expect(() => validateContent("academy", "projects", {})).toThrow(
      "Bloco de conteúdo inválido.",
    ));
  it("preserva os novos destinos administrativos depois do login", () => {
    for (const path of ["/admin/servicos", "/admin/projetos", "/admin/academy"])
      expect(getSafeRedirect(path)).toBe(path);
  });
  it("aceita HTTPS e links internos, rejeitando scripts e redirecionamentos maliciosos", () => {
    expect(isSafeLink("/contato")).toBe(true);
    expect(isSafeLink("https://leful.com.br")).toBe(true);
    for (const link of [
      "javascript:alert(1)",
      "//exemplo.com",
      "/\\exemplo.com",
      "http://exemplo.com",
      "https://usuario:senha@exemplo.com",
    ])
      expect(isSafeLink(link)).toBe(false);
    expect(isSafeLink("/arquivo.epub", true)).toBe(false);
  });
  it("exige título e limita ordem e avaliação", () => {
    expect(() => validateContent("academy", "publicacoes", { titulo: "" })).toThrow();
    expect(() =>
      validateContent("servicos", "depoimentos", { texto: "Depoimento", avaliacao: 6 }),
    ).toThrow();
    expect(() =>
      saveContentSchema.parse({
        page: "academy",
        section: "publicacoes",
        content: { titulo: "Livro" },
        position: -1,
        published: true,
      }),
    ).toThrow();
  });
});
describe("Permissão administrativa verificada no servidor", () => {
  it("nega acesso a uma pessoa autenticada sem a função admin", async () => {
    const client = {
      rpc: vi.fn().mockResolvedValue({ data: false, error: null }),
    } as unknown as SupabaseClient<Database>;
    await expect(requireContentAdmin(client, "visitor-id")).rejects.toThrow("Acesso restrito");
  });
  it("permite somente quando a consulta de papéis confirma admin", async () => {
    const rpc = vi.fn().mockResolvedValue({ data: true, error: null });
    await expect(
      requireContentAdmin({ rpc } as unknown as SupabaseClient<Database>, "admin-id"),
    ).resolves.toBeUndefined();
    expect(rpc).toHaveBeenCalledWith("has_role", { _user_id: "admin-id", _role: "admin" });
  });
  it("nega acesso quando a consulta de permissões falha", async () => {
    await expect(
      requireContentAdmin(
        {
          rpc: vi.fn().mockResolvedValue({ data: true, error: { message: "falha" } }),
        } as unknown as SupabaseClient<Database>,
        "admin-id",
      ),
    ).rejects.toThrow();
  });
});

describe("Textos institucionais das três páginas", () => {
  it.each(["servicos", "projetos", "academy"] as ContentPage[])(
    "permite editar os campos de %s sem requisitos de catálogo",
    (page) => {
      const fields = contentConfig[page].sections["pageCopy"]!.fields;
      const input: Record<string, string> = {};
      for (const field of fields)
        input[field.key] = field.kind === "link" ? "/contato" : "Texto editado";
      const saved = saveContentSchema.parse({
        page,
        section: "pageCopy",
        content: input,
        position: 0,
        published: true,
      });
      expect(saved.content[fields[0]!.key]).toBe("Texto editado");
      expect(Object.keys(saved.content)).toHaveLength(fields.length);
      expect(contentConfig[page].sections["pageCopy"]!.singleton).toBe(true);
    },
  );
  it("aceita âncoras de seção e rejeita destinos vazios dos textos institucionais", () => {
    expect(isSafeLink("#publicacoes")).toBe(true);
    expect(isSafeLink("#workshops")).toBe(true);
    expect(isSafeLink("#<script>")).toBe(false);
    expect(() => validateContent("academy", "pageCopy", {})).toThrow("Preencha destino");
  });
});

describe("Leitura dos textos junto ao catálogo", () => {
  it("retorna o conjunto institucional e filtra somente itens publicados para visitantes", async () => {
    const order = vi.fn().mockReturnThis();
    const eq = vi.fn().mockReturnThis();
    const catalog = {
      select: vi.fn().mockReturnThis(),
      order,
      eq,
      then: (resolve: (value: unknown) => unknown) =>
        Promise.resolve({
          data: [
            {
              id: "item-id",
              section: "projects",
              content: { title: "Projeto" },
              position: 0,
              published: true,
              updated_at: "2026-12-14",
            },
          ],
          error: null,
        }).then(resolve),
    };
    const texts = {
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      single: vi.fn().mockResolvedValue({
        data: { id: "texts-id", content: { text_002: "Novo título" }, updated_at: "2026-12-14" },
        error: null,
      }),
    };
    const client = {
      from: vi.fn((table: string) => (table === "page_texts" ? texts : catalog)),
    } as unknown as SupabaseClient<Database>;
    const rows = await listContent(client, "projetos", true);
    expect(rows[0]?.section).toBe("pageCopy");
    expect(rows[0]?.content).toEqual({ text_002: "Novo título" });
    expect(rows[1]?.id).toBe("item-id");
    expect(eq).toHaveBeenCalledWith("published", true);
    expect(texts.eq).toHaveBeenCalledWith("page", "projetos");
  });
});

describe("Salvamento institucional", () => {
  it.each(["servicos", "projetos", "academy"] as ContentPage[])(
    "atualiza somente o conjunto identificado de %s",
    async (page) => {
      const update = vi.fn().mockReturnThis(),
        eq = vi.fn().mockReturnThis();
      const query = {
        update,
        eq,
        select: vi.fn().mockReturnThis(),
        single: vi.fn().mockResolvedValue({ data: { id: "test-id" }, error: null }),
      };
      const from = vi.fn().mockReturnValue(query);
      await expect(
        updatePageTexts({ from } as unknown as SupabaseClient<Database>, page, "test-id", {
          text_001: "Título editado",
        }),
      ).resolves.toEqual({ id: "test-id" });
      expect(from).toHaveBeenCalledWith("page_texts");
      expect(update).toHaveBeenCalledWith({ content: { text_001: "Título editado" } });
      expect(eq).toHaveBeenCalledWith("id", "test-id");
      expect(eq).toHaveBeenCalledWith("page", page);
    },
  );
  it("não informa sucesso quando o salvamento falha", async () => {
    const query = {
      update: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      select: vi.fn().mockReturnThis(),
      single: vi.fn().mockResolvedValue({ data: null, error: { message: "falha" } }),
    };
    await expect(
      updatePageTexts(
        { from: vi.fn().mockReturnValue(query) } as unknown as SupabaseClient<Database>,
        "academy",
        "test-id",
        {},
      ),
    ).rejects.toThrow("Não foi possível salvar");
  });
});
