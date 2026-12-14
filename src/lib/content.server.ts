import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import type { ContentPage } from "./content-config";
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
  let query = client
    .from(contentTables[page])
    .select("id,section,content,position,published,updated_at")
    .order("position")
    .order("created_at")
    .order("id");
  if (onlyPublished) query = query.eq("published", true);
  const { data, error } = await query;
  if (error) throw new Error("Não foi possível carregar os conteúdos. Tente novamente.");
  const { data: texts, error: textsError } = await client
    .from("page_texts")
    .select("id,content,updated_at")
    .eq("page", page)
    .single();
  if (textsError) throw new Error("Não foi possível carregar os textos da página.");
  return [{ ...texts, section: "pageCopy", position: 0, published: true }, ...data];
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
