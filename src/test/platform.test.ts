import { contentConfig } from "@/lib/content-config";
import { sanitizeSlideHtml } from "@/lib/portal-validation";
import { describe, expect, it } from "vitest";
import { buildEpubFiles, splitChapters, toXhtml, extractImages } from "@/lib/epub-builder";
import { courseInputSchema, lessonInputSchema, quizScore, slugify } from "@/lib/course-validation";
import { isMediaPath, safeFileName, uploadPath } from "@/lib/media";
import { canChangeRoles, contactSchema, newUserSchema } from "@/lib/users-validation";
import { isSafeLink, saveContentSchema } from "@/lib/content-validation";

const meta = { title: "Livro & Teste", author: "Autora", language: "pt-BR", publisher: "LeFul", description: "", identifier: "urn:uuid:1", modified: "2026-12-15T00:00:00Z" };

describe("conversor de Word para EPUB", () => {
  const html = "<p>Dedicatória</p><h1>Capítulo Um</h1><p>a</p><h2>Seção A</h2><p>b</p><h1>Capítulo <em>Dois</em></h1><p>c</p>";
  it("cada Título 1 abre um capítulo e o texto anterior vira abertura", () => {
    expect(splitChapters(html).map((c) => c.title)).toEqual(["Abertura", "Capítulo Um", "Capítulo Dois"]);
  });
  it("cada Título 2 entra no sumário como seção do seu capítulo", () => {
    const chapters = splitChapters(html);
    expect(chapters[1]?.sections).toEqual([{ title: "Seção A", anchor: "c2-s1" }]);
    expect(chapters[1]?.html).toContain('<h2 id="c2-s1">');
  });
  it("documento sem títulos vira um único capítulo", () => {
    expect(splitChapters("<p>só texto</p>", "Meu livro").map((c) => c.title)).toEqual(["Meu livro"]);
  });
  it("gera sumário, capítulos na ordem e o tipo de arquivo em primeiro lugar", () => {
    const files = buildEpubFiles({ meta, chapters: splitChapters(html), template: "editorial" });
    expect(files[0]).toEqual({ path: "mimetype", content: "application/epub+zip" });
    const nav = String(files.find((f) => f.path === "OEBPS/nav.xhtml")?.content);
    expect(nav).toContain('<a href="chapter-002.xhtml">Capítulo Um</a>');
    expect(nav).toContain('<a href="chapter-002.xhtml#c2-s1">Seção A</a>');
    expect(files.filter((f) => /chapter-\d+\.xhtml$/.test(f.path))).toHaveLength(3);
    expect(String(files.find((f) => f.path === "OEBPS/content.opf")?.content)).toContain("<dc:title>Livro &amp; Teste</dc:title>");
  });
  it("fecha elementos vazios e separa imagens embutidas", () => {
    expect(toXhtml('<p>a<br>b&nbsp;c</p><img src="x.png">')).toBe('<p>a<br/>b&#160;c</p><img src="x.png"/>');
    const out = extractImages('<img src="data:image/png;base64,AAAA" />');
    expect(out.html).toContain('src="images/img-1.png"');
    expect(out.images[0]?.data.length).toBe(3);
  });
});

describe("cursos", () => {
  it("gera endereço sem acentos", () => { expect(slugify("Gestão do Conhecimento: Módulo 1")).toBe("gestao-do-conhecimento-modulo-1"); });
  it("quiz exige alternativa correta existente", () => {
    const base = { unit_id: "11111111-1111-4111-8111-000000000100", kind: "quiz", title: "Quiz", description: "", duration: "", media_url: "", body: "", position: 10 };
    expect(lessonInputSchema.safeParse({ ...base, quiz: [{ question: "?", options: ["a", "b"], answer: 2 }] }).success).toBe(false);
    expect(lessonInputSchema.safeParse({ ...base, quiz: [{ question: "?", options: ["a", "b"], answer: 1 }] }).success).toBe(true);
  });
  it("calcula o percentual de acertos", () => {
    const quiz = [{ question: "1", options: ["a", "b"], answer: 0 }, { question: "2", options: ["a", "b"], answer: 1 }];
    expect(quizScore(quiz, [0, 0])).toBe(50);
    expect(quizScore(quiz, [0, 1])).toBe(100);
  });
  it("recusa capa com endereço inseguro", () => {
    const base = { slug: "curso", title: "Curso", subtitle: "", description: "", hours: 0, authors: "", institution: "", accessibility: [], published: false, position: 0 };
    expect(courseInputSchema.safeParse({ ...base, cover_url: "http://x/a.png" }).success).toBe(false);
    expect(courseInputSchema.safeParse({ ...base, cover_url: "/api/public/media/uploads/a.png" }).success).toBe(true);
  });
});

describe("arquivos enviados", () => {
  it("normaliza nomes e aceita só caminhos internos simples", () => {
    expect(safeFileName("Relatório Final (v2).PDF")).toBe("relatorio-final-v2-.pdf");
    expect(isMediaPath(uploadPath("Capa Nova.png", 1000))).toBe(true);
    expect(isMediaPath("../client-files/x.pdf")).toBe(false);
    expect(isMediaPath("uploads/../x")).toBe(false);
  });
  it("imagem enviada pelo painel vale em campos de imagem", () => {
    expect(isSafeLink("/api/public/media/uploads/a.png", true)).toBe(true);
    expect(isSafeLink("/outra/coisa.png", true)).toBe(false);
  });
});

describe("acessos e contato", () => {
  it("ninguém retira a própria administração", () => {
    expect(canChangeRoles("a", "a", ["client"])).toBe(false);
    expect(canChangeRoles("a", "a", ["admin", "client"])).toBe(true);
    expect(canChangeRoles("a", "b", [])).toBe(true);
  });
  it("senha inicial tem ao menos 8 caracteres", () => {
    expect(newUserSchema.safeParse({ email: "a@b.co", name: "A", password: "1234567", role: "visitor" }).success).toBe(false);
  });
  it("mensagem de contato exige e-mail válido e texto", () => {
    expect(contactSchema.safeParse({ nome: "Ana", email: "x", mensagem: "Olá, tudo bem?" }).success).toBe(false);
    expect(contactSchema.safeParse({ nome: "Ana", email: "ana@x.com", mensagem: "Olá, tudo bem?" }).success).toBe(true);
  });
  it("conteúdo novo não é reservado por padrão", () => {
    const parsed = saveContentSchema.safeParse({ page: "servicos", section: "depoimentos", content: { texto: "Bom", avaliacao: 5, autor: "A" }, position: 0, published: false });
    expect(parsed.success && parsed.data.restricted).toBe(false);
  });
});

describe("proteção de arquivos e textos", () => {
  it("não permite publicar arquivo reservado nem reservar arquivo público sem reenviar", () => {
    const base = { page: "academy", section: "publicacoes", content: { titulo: "Livro", arquivoUrl: "/api/public/media/uploads/livro.epub" }, position: 0, published: true, restricted: true };
    // Usa o campo de arquivo real da configuração, independentemente do nome editorial.
    const field = contentConfig.academy.sections["publicacoes"]?.fields.find((f) => /Arquivo ou EPUB/.test(f.label));
    expect(field).toBeDefined();
    const key = field!.key;
    expect(() => saveContentSchema.parse({ ...base, content: { titulo: "Livro", [key]: "/api/public/media/uploads/livro.epub" } })).toThrow("arquivos públicos");
    expect(() => saveContentSchema.parse({ ...base, restricted: false, content: { titulo: "Livro", [key]: "/private-media/uploads/livro.epub" } })).toThrow("arquivos privados");
  });
  it("remove HTML perigoso e preserva formatação simples", () => {
    expect(sanitizeSlideHtml('<p style="text-align:center">Texto <b>forte</b><img src=x onerror=alert(1)></p><svg onload=alert(1)></svg>')).toBe('<p style="text-align:center">Texto <b>forte</b></p>');
  });
});
