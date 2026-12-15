import { createServerFn } from "@tanstack/react-start";
import { queryOptions } from "@tanstack/react-query";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { createPublicContentClient, requireContentAdmin } from "./content.server";
import { loadCourses } from "./course.server";
import { courseInputSchema, lessonInputSchema, unitInputSchema } from "./course-validation";
import { sanitizeSlideHtml } from "./portal-validation";

export const getPublicCourses = createServerFn({ method: "GET" }).handler(async () => loadCourses(createPublicContentClient(), true));
export const publicCoursesOptions = queryOptions({ queryKey: ["public-courses"], queryFn: () => getPublicCourses(), staleTime: 0 });

export const getAdminCourses = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await requireContentAdmin(context.supabase, context.userId);
    return loadCourses(context.supabase, false);
  });
export const adminCoursesOptions = queryOptions({ queryKey: ["admin-courses"], queryFn: () => getAdminCourses(), staleTime: 0 });

const idInput = (d: unknown) => z.object({ id: z.uuid() }).parse(d);

export const saveCourse = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => courseInputSchema.parse(d))
  .handler(async ({ context, data }) => {
    await requireContentAdmin(context.supabase, context.userId);
    const { id, ...values } = data;
    if (id) {
      const { data: old } = await context.supabase.from("courses").select("slug").eq("id", id).single();
      if (!old || old.slug !== values.slug) throw new Error("O endereço do curso não pode mudar: preserva matrículas e links existentes.");
    }
    const table = context.supabase.from("courses");
    const { data: row, error } = await (id ? table.update(values).eq("id", id) : table.insert(values)).select("id").single();
    if (error) throw new Error(error.code === "23505" ? "Já existe um curso com esse endereço." : "Não foi possível salvar o curso.");
    return row;
  });
export const deleteCourse = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(idInput)
  .handler(async ({ context, data }) => {
    await requireContentAdmin(context.supabase, context.userId);
    const { data: rows, error } = await context.supabase.from("courses").delete().eq("id", data.id).select("id");
    if (error || rows.length !== 1) throw new Error("Não foi possível excluir o curso.");
    return true;
  });
export const saveUnit = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => unitInputSchema.parse(d))
  .handler(async ({ context, data }) => {
    await requireContentAdmin(context.supabase, context.userId);
    const { id, ...values } = data;
    if (id) {
      const { data: old } = await context.supabase.from("course_units").select("slug,course_id").eq("id", id).single();
      if (!old || old.slug !== values.slug || old.course_id !== values.course_id) throw new Error("A unidade mantém seu endereço e curso para preservar o progresso dos alunos.");
    }
    const table = context.supabase.from("course_units");
    const { data: row, error } = await (id ? table.update(values).eq("id", id) : table.insert(values)).select("id").single();
    if (error) throw new Error(error.code === "23505" ? "Já existe uma unidade com esse endereço neste curso." : "Não foi possível salvar a unidade.");
    return row;
  });
export const deleteUnit = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(idInput)
  .handler(async ({ context, data }) => {
    await requireContentAdmin(context.supabase, context.userId);
    const { data: rows, error } = await context.supabase.from("course_units").delete().eq("id", data.id).select("id");
    if (error || rows.length !== 1) throw new Error("Não foi possível excluir a unidade.");
    return true;
  });
export const saveLesson = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => lessonInputSchema.parse(d))
  .handler(async ({ context, data }) => {
    await requireContentAdmin(context.supabase, context.userId);
    const { id, ...rest } = data;
    const values = { ...rest, body: sanitizeSlideHtml(rest.body) };
    const table = context.supabase.from("course_lessons");
    const { data: row, error } = await (id ? table.update(values).eq("id", id) : table.insert(values)).select("id").single();
    if (error) throw new Error("Não foi possível salvar a aula.");
    return row;
  });
export const deleteLesson = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(idInput)
  .handler(async ({ context, data }) => {
    await requireContentAdmin(context.supabase, context.userId);
    const { data: rows, error } = await context.supabase.from("course_lessons").delete().eq("id", data.id).select("id");
    if (error || rows.length !== 1) throw new Error("Não foi possível excluir a aula.");
    return true;
  });
