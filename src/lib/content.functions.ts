import { createServerFn } from "@tanstack/react-start";
import { queryOptions } from "@tanstack/react-query";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import {
  contentTables,
  createPublicContentClient,
  listContent,
  requireContentAdmin,
} from "./content.server";
import { pageSchema, saveContentSchema } from "./content-validation";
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
    const values = {
      section: data.section,
      content: data.content as NonNullable<Json>,
      position: data.position,
      published: data.published,
    };
    const table = context.supabase.from(contentTables[data.page]);
    const query = data.id ? table.update(values).eq("id", data.id) : table.insert(values);
    const { data: row, error } = await query.select("id").single();
    if (error) throw new Error("Não foi possível salvar o conteúdo.");
    return row;
  });
export const deleteContent = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ page: pageSchema, id: z.uuid() }).parse(input))
  .handler(async ({ context, data }) => {
    await requireContentAdmin(context.supabase, context.userId);
    const { data: rows, error } = await context.supabase
      .from(contentTables[data.page])
      .delete()
      .eq("id", data.id)
      .select("id");
    if (error || rows.length !== 1) throw new Error("Não foi possível excluir o conteúdo.");
    return { deleted: true };
  });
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
