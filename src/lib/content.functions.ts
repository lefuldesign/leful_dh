import { createServerFn } from "@tanstack/react-start";
import { queryOptions } from "@tanstack/react-query";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import {
  contentTables,
  createPublicContentClient,
  listContent,
  listRestricted,
  requireContentAdmin,
  updatePageTexts,
} from "./content.server";
import { pageSchema, saveContentSchema } from "./content-validation";
import { institutionalPages } from "./institutional-config";
import type { ContentPage } from "./content-config";
import type { Json } from "@/integrations/supabase/types";

export const checkContentAdmin = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await requireContentAdmin(context.supabase, context.userId);
    return true;
  });
export const getPublicContent = createServerFn({ method: "GET" })
  .inputValidator((input: unknown) => pageSchema.parse(input))
  .handler(async ({ data }) => listContent(createPublicContentClient(), data, true));
export const getAdminContent = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => pageSchema.parse(input))
  .handler(async ({ context, data }) => {
    await requireContentAdmin(context.supabase, context.userId);
    return listContent(context.supabase, data, false);
  });
export const saveContent = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => saveContentSchema.parse(input))
  .handler(async ({ context, data }) => {
    await requireContentAdmin(context.supabase, context.userId);
    if (data.section === "pageCopy") {
      if (!data.id) throw new Error("Edite o conjunto existente de textos da página.");
      return updatePageTexts(
        context.supabase,
        data.page,
        data.id,
        data.content as NonNullable<Json>,
      );
    }
    if (institutionalPages.includes(data.page as (typeof institutionalPages)[number])) throw new Error("As páginas institucionais só permitem editar o conjunto de textos existente.");
    const { data: texts, error: textsError } = await context.supabase
      .from("page_texts")
      .select("id")
      .eq("id", data.id ?? "00000000-0000-0000-0000-000000000000")
      .maybeSingle();
    if (textsError || texts)
      throw new Error("Os textos institucionais só podem ser alterados pelo editor de textos.");
    const values = {
      section: data.section,
      content: data.content as NonNullable<Json>,
      position: data.position,
      published: data.published,
    };
    let result;
    if (data.page === "servicos") {
      const table = context.supabase.from("servicos");
      result = await (data.id ? table.update(values).eq("id", data.id) : table.insert(values)).select("id").single();
    } else {
      const table = context.supabase.from(contentTables[data.page as "projetos" | "academy"]);
      const full = { ...values, restricted: data.restricted };
      result = await (data.id ? table.update(full).eq("id", data.id) : table.insert(full)).select("id").single();
    }
    const { data: row, error } = result;
    if (error) throw new Error("Não foi possível salvar o conteúdo.");
    return row;
  });
export const deleteContent = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ page: pageSchema, id: z.uuid() }).parse(input))
  .handler(async ({ context, data }) => {
    await requireContentAdmin(context.supabase, context.userId);
    if (institutionalPages.includes(data.page as (typeof institutionalPages)[number])) throw new Error("As páginas institucionais só permitem editar o conjunto de textos existente.");
    const { data: texts, error: textsError } = await context.supabase
      .from("page_texts")
      .select("id")
      .eq("id", data.id)
      .maybeSingle();
    if (textsError || texts)
      throw new Error("Os textos da página não podem ser excluídos; edite seus campos.");
    const { data: rows, error } = await context.supabase
      .from(contentTables[data.page as "projetos" | "academy"])
      .delete()
      .eq("id", data.id)
      .select("id");
    if (error || rows.length !== 1) throw new Error("Não foi possível excluir o conteúdo.");
    return { deleted: true };
  });
export const getRestrictedContent = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => listRestricted(context.supabase));
export const restrictedContentOptions = queryOptions({ queryKey: ["restricted-content"], queryFn: () => getRestrictedContent(), staleTime: 0 });
export const publicContentOptions = (page: ContentPage) =>
  queryOptions({
    queryKey: ["public-content", page],
    queryFn: () => getPublicContent({ data: page }),
    staleTime: 0,
  });
export const adminContentOptions = (page: ContentPage) =>
  queryOptions({
    queryKey: ["admin-content", page],
    queryFn: () => getAdminContent({ data: page }),
    staleTime: 0,
  });
export type ContentRow = Awaited<ReturnType<typeof getAdminContent>>[number];
export function groupContent(rows: ContentRow[]) {
  const result: Record<string, Record<string, unknown>[]> = {};
  for (const row of rows) {
    if (row.content && typeof row.content === "object" && !Array.isArray(row.content)) {
      (result[row.section] ??= []).push({ ...row.content, id: row.id });
    }
  }
  return result;
}
