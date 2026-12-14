import { createServerFn } from "@tanstack/react-start";
import { queryOptions } from "@tanstack/react-query";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { requireContentAdmin } from "./content.server";
import { slideDeckSchema, taskStatusSchema } from "./portal-validation";
import type { Json } from "@/integrations/supabase/types";

export const getMyAccount = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const sb = context.supabase;
    const [roles, enrollments, projects] = await Promise.all([
      sb.from("user_roles").select("role").eq("user_id", context.userId),
      sb.from("enrollments").select("id,course_slug,progress,created_at").eq("user_id", context.userId),
      sb.from("client_projects").select("id,title,description,due_date").eq("client_id", context.userId).order("created_at", { ascending: false }),
    ]);
    const projectIds = (projects.data ?? []).map((p) => p.id);
    const tasks = projectIds.length
      ? await sb.from("client_tasks").select("id,project_id,title,notes,status,due_date,position").in("project_id", projectIds).order("position").order("created_at")
      : { data: [] };
    return {
      roles: (roles.data ?? []).map((r) => String(r.role)),
      enrollments: (enrollments.data ?? []).map((e) => ({ ...e, progress: Array.isArray(e.progress) ? e.progress.map(String) : [] })),
      projects: projects.data ?? [],
      tasks: tasks.data ?? [],
    };
  });
export const myAccountOptions = queryOptions({ queryKey: ["my-account"], queryFn: () => getMyAccount() });

export const enrollCourse = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ slug: z.literal("janelas-para-o-futuro") }).parse(d))
  .handler(async ({ context, data }) => {
    const { error } = await context.supabase.from("enrollments").upsert({ user_id: context.userId, course_slug: data.slug }, { onConflict: "user_id,course_slug", ignoreDuplicates: true });
    if (error) throw new Error("Não foi possível concluir a matrícula.");
    return true;
  });

export const markUnitDone = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ enrollmentId: z.string().uuid(), units: z.array(z.string().max(120)).max(50) }).parse(d))
  .handler(async ({ context, data }) => {
    const { error } = await context.supabase.from("enrollments").update({ progress: data.units }).eq("id", data.enrollmentId).eq("user_id", context.userId);
    if (error) throw new Error("Não foi possível salvar o progresso.");
    return true;
  });

export const moveTask = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ id: z.string().uuid(), status: taskStatusSchema }).parse(d))
  .handler(async ({ context, data }) => {
    const { error } = await context.supabase.from("client_tasks").update({ status: data.status }).eq("id", data.id);
    if (error) throw new Error("Não foi possível mover a tarefa.");
    return true;
  });

export const addTask = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ projectId: z.string().uuid(), title: z.string().trim().min(1).max(200), notes: z.string().max(2000).default(""), dueDate: z.string().date().nullable().default(null) }).parse(d))
  .handler(async ({ context, data }) => {
    const { error } = await context.supabase.from("client_tasks").insert({ project_id: data.projectId, title: data.title, notes: data.notes, due_date: data.dueDate });
    if (error) throw new Error("Não foi possível criar a tarefa.");
    return true;
  });

/* ---------- Admin ---------- */
export const listClients = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await requireContentAdmin(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: roleRows } = await supabaseAdmin.from("user_roles").select("user_id").eq("role", "client");
    const ids = (roleRows ?? []).map((r) => r.user_id);
    const clients = await Promise.all(ids.map(async (id) => {
      const { data } = await supabaseAdmin.auth.admin.getUserById(id);
      return { id, email: data.user?.email ?? "", name: String(data.user?.user_metadata?.["full_name"] ?? "") };
    }));
    const { data: projects } = await supabaseAdmin.from("client_projects").select("id,client_id,title,description,due_date").order("created_at", { ascending: false });
    const pIds = (projects ?? []).map((p) => p.id);
    const { data: tasks } = pIds.length ? await supabaseAdmin.from("client_tasks").select("id,project_id,title,notes,status,due_date,position").in("project_id", pIds).order("position") : { data: [] };
    return { clients, projects: projects ?? [], tasks: tasks ?? [] };
  });
export const adminClientsOptions = queryOptions({ queryKey: ["admin-clients"], queryFn: () => listClients() });

export const createClientAccount = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ email: z.string().trim().email(), name: z.string().trim().min(1).max(120), password: z.string().min(8).max(72) }).parse(d))
  .handler(async ({ context, data }) => {
    await requireContentAdmin(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: created, error } = await supabaseAdmin.auth.admin.createUser({ email: data.email, password: data.password, email_confirm: true, user_metadata: { full_name: data.name } });
    if (error || !created.user) throw new Error("Não foi possível criar o cliente. Verifique se o e-mail já está cadastrado.");
    const { error: roleError } = await supabaseAdmin.from("user_roles").insert({ user_id: created.user.id, role: "client" });
    if (roleError) throw new Error("Cliente criado, mas o papel não foi atribuído.");
    return true;
  });

export const createClientProject = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ clientId: z.string().uuid(), title: z.string().trim().min(1).max(200), description: z.string().max(4000).default(""), dueDate: z.string().date().nullable().default(null) }).parse(d))
  .handler(async ({ context, data }) => {
    await requireContentAdmin(context.supabase, context.userId);
    const { error } = await context.supabase.from("client_projects").insert({ client_id: data.clientId, title: data.title, description: data.description, due_date: data.dueDate });
    if (error) throw new Error("Não foi possível criar o projeto.");
    return true;
  });

export const deleteTask = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ id: z.string().uuid() }).parse(d))
  .handler(async ({ context, data }) => {
    await requireContentAdmin(context.supabase, context.userId);
    const { error } = await context.supabase.from("client_tasks").delete().eq("id", data.id);
    if (error) throw new Error("Não foi possível excluir a tarefa.");
    return true;
  });

export const getDeck = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await requireContentAdmin(context.supabase, context.userId);
    const { data, error } = await context.supabase.from("slide_decks").select("id,title,slides").order("updated_at").limit(1).single();
    if (error) throw new Error("Apresentação não encontrada.");
    const parsed = slideDeckSchema.safeParse(data.slides);
    return { id: data.id, title: data.title, slides: parsed.success ? parsed.data : [] };
  });
export const deckOptions = queryOptions({ queryKey: ["slide-deck"], queryFn: () => getDeck() });

export const saveDeck = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ id: z.string().uuid(), title: z.string().trim().min(1).max(200), slides: slideDeckSchema }).parse(d))
  .handler(async ({ context, data }) => {
    await requireContentAdmin(context.supabase, context.userId);
    const { error } = await context.supabase.from("slide_decks").update({ title: data.title, slides: data.slides as unknown as NonNullable<Json>, updated_at: new Date().toISOString() }).eq("id", data.id);
    if (error) throw new Error("Não foi possível salvar a apresentação.");
    return true;
  });
