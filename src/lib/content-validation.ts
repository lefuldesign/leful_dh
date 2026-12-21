import { editorialFields, fieldLimit, type EditorialField } from "./editorial";
import { categories } from "./editorial-support";
import { z } from "zod";
import { contentConfig, type ContentPage } from "./content-config";
import { MEDIA_PREFIX, RESTRICTED_PREFIX } from "./media";

export const pageSchema = z.enum([
  "servicos",
  "projetos",
  "academy",
  "home",
  "sobre",
  "manifesto",
  "contato",
]);
export const iconNames = [
  "FaShieldAlt",
  "FaChalkboardTeacher",
  "FaPuzzlePiece",
  "FaBrain",
  "FaFileContract",
  "FaCode",
  "FaUniversalAccess",
  "FaLaptopCode",
];
export const styleNames = ["bg-primary", "bg-secondary", "bg-dark", "bg-alert"];
export function isSafeLink(value: string, httpsOnly = false): boolean {
  if (!value) return true;
  if (/[\s\\]/.test(value) || Array.from(value).some((c) => c.charCodeAt(0) < 32)) return false;
  if (!httpsOnly && /^#[a-zA-Z][a-zA-Z0-9_-]*$/.test(value)) return true;
  if (!httpsOnly && value.startsWith("/") && !value.startsWith("//")) return true;
  if (
    (value.startsWith(MEDIA_PREFIX) || value.startsWith(RESTRICTED_PREFIX)) &&
    !value.includes("..")
  )
    return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}
export function readField(content: Record<string, unknown>, key: string): unknown {
  let current: unknown = content;
  for (const part of key.split(".")) {
    if (!current || typeof current !== "object" || Array.isArray(current)) return undefined;
    current = (current as Record<string, unknown>)[part];
  }
  return current;
}
export function writeField(content: Record<string, unknown>, key: string, value: unknown): void {
  const parts = key.split(".");
  let target = content;
  for (const part of parts.slice(0, -1)) {
    const next = target[part];
    if (!next || typeof next !== "object" || Array.isArray(next)) target[part] = {};
    target = target[part] as Record<string, unknown>;
  }
  const last = parts.at(-1);
  if (last) target[last] = value;
}
export function validateContent(
  page: ContentPage,
  section: string,
  input: Record<string, unknown>,
): Record<string, unknown> {
  const definition = contentConfig[page].sections[section];
  if (!definition) throw new Error("Bloco de conteúdo inválido.");
  const output: Record<string, unknown> = {};
  for (const field of definition.fields) {
    const raw = readField(input, field.key);
    let value: unknown;
    if (field.kind === "lines") {
      value = z
        .array(z.string().trim().max(2000))
        .max(100)
        .parse(raw ?? field.default ?? []);
    } else if (field.kind === "number") {
      value = z
        .number()
        .int()
        .min(1)
        .max(5)
        .parse(raw ?? 5);
    } else {
      const text = z
        .string()
        .trim()
        .max(field.kind === "textarea" ? 10000 : 2000)
        .parse(raw ?? field.default ?? "");
      if (field.required && !text) throw new Error(`Preencha ${field.label.toLowerCase()}.`);
      if (
        (field.kind === "link" || field.kind === "https") &&
        !isSafeLink(text, field.kind === "https")
      )
        throw new Error(`${field.label}: use um endereço HTTPS ou um caminho interno permitido.`);
      if (field.kind === "color" && !/^#[0-9a-f]{6}$/i.test(text))
        throw new Error("Use uma cor hexadecimal com seis dígitos.");
      if (field.kind === "icon" && !iconNames.includes(text))
        throw new Error("Escolha um ícone da lista.");
      if (field.kind === "style" && !styleNames.includes(text))
        throw new Error("Escolha um estilo da lista.");
      value = text;
    }
    writeField(output, field.key, value);
  }
  if (
    page === "projetos" &&
    section !== "pageCopy" &&
    !output["externalUrl"] &&
    !output["linkInterno"]
  )
    throw new Error("Informe o destino interno ou o link externo do projeto.");
  if (section === "areasAtuacaoData") {
    if (output["category"] && !categories.includes(String(output["category"])))
      throw new Error("Escolha uma necessidade da lista.");
    if (output["cover"] && !output["alternative"]) throw new Error("Descreva a imagem do serviço.");
  }
  if (section === "pageCopy" && (page === "home" || page === "academy")) {
    for (const field of editorialFields[page]) {
      const raw = input[field.key];
      if (raw === undefined) continue;
      const value = z.string().parse(raw).trim();
      const error = editorialError(field, value);
      if (error) throw new Error(error);
      output[field.key] = value;
    }
  }
  return output;
}
export const saveContentSchema = z
  .object({
    page: pageSchema,
    id: z.uuid().optional(),
    section: z.string().max(100),
    content: z.record(z.string(), z.unknown()),
    position: z.number().int().min(0).max(100000),
    published: z.boolean(),
    restricted: z.boolean().default(false),
  })
  .transform((data) => ({
    ...data,
    content: (() => {
      if (data.restricted && (data.page === "servicos" || data.section === "pageCopy"))
        throw new Error("Este bloco é público e não admite conteúdo reservado.");
      if (data.section === "pageCopy" && !data.published)
        throw new Error("Textos de página exigem publicação explícita.");
      const content = validateContent(data.page, data.section, data.content);
      if (data.restricted && JSON.stringify(content).includes(MEDIA_PREFIX))
        throw new Error(
          "Este conteúdo usa arquivos públicos. Reenvie os arquivos com Reservado marcado antes de salvar.",
        );
      if (!data.restricted && JSON.stringify(content).includes(RESTRICTED_PREFIX))
        throw new Error(
          "Este conteúdo tem arquivos privados. Remova-os ou mantenha o conteúdo reservado.",
        );
      return content;
    })(),
  }));
export type SaveContentInput = z.input<typeof saveContentSchema>;
export function contentTitle(
  page: ContentPage,
  section: string,
  content: Record<string, unknown>,
): string {
  if (section === "pageCopy") return `Textos institucionais de ${contentConfig[page].label}`;
  const key = contentConfig[page].sections[section]?.titleKey ?? "titulo";
  const value = readField(content, key);
  return typeof value === "string" ? value : "Sem título";
}

export function editorialError(field: EditorialField, raw: string) {
  const value = raw.trim();
  if (!value && field.required) return "Preencha o campo " + field.label + ".";
  if (value.length > fieldLimit(field) || /[<>]/.test(value))
    return field.label + " exige texto simples com até " + fieldLimit(field) + " caracteres.";
  if (
    field.kind === "link" &&
    (!/^(?:https:\/\/|\/(?!\/))/.test(value) ||
      !isSafeLink(value) ||
      value.startsWith(RESTRICTED_PREFIX))
  )
    return "Revise o destino de " + field.label + ". Use / ou HTTPS.";
  if (field.kind === "visibility" && !["sim", "não"].includes(value))
    return "Escolha Exibir ou Ocultar.";
  return "";
}
