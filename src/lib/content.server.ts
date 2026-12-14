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
  return data;
}
