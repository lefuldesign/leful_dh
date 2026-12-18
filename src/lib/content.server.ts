import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Json } from "@/integrations/supabase/types";
import type { Database } from "@/integrations/supabase/types";
import { contentConfig, type ContentPage } from "./content-config";
import { institutionalPages } from "./institutional-config";
import { isMediaPath, RESTRICTED_BUCKET, RESTRICTED_PREFIX } from "./media";
export const contentTables = {
  servicos: "servicos",
  projetos: "projetos",
  academy: "academy_itens",
} as const;
export async function requireContentAdmin(client: SupabaseClient<Database>, userId: string) {
  const { data, error } = await client.rpc("has_role", { _user_id: userId, _role: "admin" });
  if (error || data !== true) throw new Error("Acesso restrito a administradores.");
}
export function createPublicContentClient() {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("Não foi possível conectar ao conteúdo.");
  return createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`)
          headers.delete("Authorization");
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}
export async function listContent(
  client: SupabaseClient<Database>,
  page: ContentPage,
  onlyPublished: boolean,
) {
  if (institutionalPages.includes(page as (typeof institutionalPages)[number])) {
    const { data: texts, error } = await client.from("page_texts").select("id,content,updated_at").eq("page", page).single();
    if (error) throw new Error("Não foi possível carregar os textos da página.");
    const defaults = Object.fromEntries((contentConfig[page].sections["pageCopy"]?.fields ?? []).map((field) => [field.key, field.default ?? ""]));
    const stored = texts.content && typeof texts.content === "object" && !Array.isArray(texts.content) ? texts.content : {};
    return [{ ...texts, content: { ...defaults, ...stored }, section: "pageCopy", position: 0, published: true, restricted: false }];
  }
  const fail = () => new Error("Não foi possível carregar os conteúdos. Tente novamente.");
  let data: { id: string; section: string; content: Database["public"]["Tables"]["servicos"]["Row"]["content"]; position: number; published: boolean; updated_at: string; restricted: boolean }[];
  if (page === "servicos") {
    let query = client.from("servicos").select("id,section,content,position,published,updated_at").order("position").order("created_at").order("id");
    if (onlyPublished) query = query.eq("published", true);
    const result = await query;
    if (result.error) throw fail();
    data = result.data.map((row) => ({ ...row, restricted: false }));
  } else {
    let query = client.from(contentTables[page as "projetos" | "academy"]).select("id,section,content,position,published,updated_at,restricted").order("position").order("created_at").order("id");
    // A vitrine pública nunca lista itens reservados, mesmo para quem está conectado.
    if (onlyPublished) query = query.eq("published", true).eq("restricted", false);
    const result = await query;
    if (result.error) throw fail();
    data = result.data;
  }
  const { data: texts, error: textsError } = await client
    .from("page_texts")
    .select("id,content,updated_at")
    .eq("page", page)
    .single();
  if (textsError) throw new Error("Não foi possível carregar os textos da página.");
  return [{ ...texts, section: "pageCopy", position: 0, published: true, restricted: false }, ...data];
}

/** Itens reservados que as regras de acesso deixam a pessoa conectada ver. */
export async function listRestricted(client: SupabaseClient<Database>) {
  const [projetos, academy] = await Promise.all([
    client.from("projetos").select("id,section,content,position").eq("published", true).eq("restricted", true).order("position").order("id"),
    client.from("academy_itens").select("id,section,content,position").eq("published", true).eq("restricted", true).order("position").order("id"),
  ]);
  if (projetos.error || academy.error) throw new Error("Não foi possível carregar os conteúdos reservados.");
  const signContent = async (value: unknown): Promise<Json> => {
    if (typeof value === "string" && value.startsWith(RESTRICTED_PREFIX)) {
      const path = value.slice(RESTRICTED_PREFIX.length);
      if (!isMediaPath(path)) return "";
      const { data, error } = await client.storage.from(RESTRICTED_BUCKET).createSignedUrl(path, 600);
      if (error || !data?.signedUrl) throw new Error("Não foi possível abrir um dos arquivos reservados.");
      return data.signedUrl;
    }
    if (Array.isArray(value)) return Promise.all(value.map((v) => signContent(v)));
    if (value && typeof value === "object") {
      const entries = await Promise.all(Object.entries(value).map(async ([k, v]) => [k, await signContent(v)] as const));
      return Object.fromEntries(entries);
    }
    if (typeof value === "string" || typeof value === "number" || typeof value === "boolean" || value === null) return value;
    return null;
  };
  // As linhas já passaram pela autorização do banco; os arquivos só ganham link temporário depois disso.
  return Promise.all([
    ...projetos.data.map((row) => ({ ...row, page: "projetos" as const })),
    ...academy.data.map((row) => ({ ...row, page: "academy" as const })),
  ].map(async (row) => ({ ...row, content: await signContent(row.content) })));
}

export async function updatePageTexts(
  client: SupabaseClient<Database>,
  page: ContentPage,
  id: string,
  content: NonNullable<Database["public"]["Tables"]["page_texts"]["Update"]["content"]>,
) {
  const { data: row, error } = await client
    .from("page_texts")
    .update({ content })
    .eq("id", id)
    .eq("page", page)
    .select("id")
    .single();
  if (error) throw new Error("Não foi possível salvar os textos da página.");
  return row;
}
