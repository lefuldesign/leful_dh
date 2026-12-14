import { describe, it, expect, vi } from "vitest";
import { contentConfig, type ContentPage } from "@/lib/content-config";
import { isSafeLink, validateContent, saveContentSchema } from "@/lib/content-validation";
import { requireContentAdmin } from "@/lib/content.server";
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
