import { createServerFn } from "@tanstack/react-start";
import { queryOptions } from "@tanstack/react-query";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { requireContentAdmin } from "./content.server";
import { canChangeRoles, contactSchema, newUserSchema, roleNames, rolesSchema, type RoleName } from "./users-validation";

export const listUsers = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await requireContentAdmin(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const users: { id: string; email: string; name: string; createdAt: string; lastSignIn: string | null }[] = [];
    for (let page = 1; page <= 10; page += 1) {
      const { data, error } = await supabaseAdmin.auth.admin.listUsers({ page, perPage: 200 });
      if (error) throw new Error("Não foi possível listar as contas.");
      users.push(...data.users.map((u) => ({ id: u.id, email: u.email ?? "", name: String(u.user_metadata?.["full_name"] ?? ""), createdAt: u.created_at, lastSignIn: u.last_sign_in_at ?? null })));
      if (data.users.length < 200) break;
    }
    const { data: roles, error: roleError } = await supabaseAdmin.from("user_roles").select("user_id,role");
    if (roleError) throw new Error("Não foi possível ler as permissões.");
    const { data: enrollments } = await supabaseAdmin.from("enrollments").select("user_id,course_slug");
    return {
      me: context.userId,
      users: users.map((u) => ({
        ...u,
        roles: (roles ?? []).filter((r) => r.user_id === u.id).map((r) => String(r.role)).filter((r): r is RoleName => (roleNames as readonly string[]).includes(r)),
        courses: (enrollments ?? []).filter((e) => e.user_id === u.id).map((e) => e.course_slug),
      })),
    };
  });
export const adminUsersOptions = queryOptions({ queryKey: ["admin-users"], queryFn: () => listUsers(), staleTime: 0 });

export const createUserAccount = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => newUserSchema.parse(d))
  .handler(async ({ context, data }) => {
    await requireContentAdmin(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: created, error } = await supabaseAdmin.auth.admin.createUser({ email: data.email, password: data.password, email_confirm: true, user_metadata: { full_name: data.name } });
    if (error || !created.user) throw new Error("Não foi possível criar a conta. Verifique se o e-mail já está cadastrado.");
    if (data.role !== "student") {
      const { error: roleError } = await supabaseAdmin.from("user_roles").insert({ user_id: created.user.id, role: data.role });
      if (roleError) throw new Error("Conta criada, mas a permissão não foi atribuída.");
    }
    return true;
  });

export const setUserRoles = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => rolesSchema.parse(d))
  .handler(async ({ context, data }) => {
    await requireContentAdmin(context.supabase, context.userId);
    if (!canChangeRoles(context.userId, data.userId, data.roles)) throw new Error("Você não pode retirar a sua própria administração.");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: current, error } = await supabaseAdmin.from("user_roles").select("id,role").eq("user_id", data.userId);
    if (error) throw new Error("Não foi possível ler as permissões.");
    const wanted = new Set<string>(data.roles);
    const toRemove = current.filter((r) => !wanted.has(String(r.role))).map((r) => r.id);
    const toAdd = data.roles.filter((role) => !current.some((r) => String(r.role) === role));
    if (toAdd.length) {
      const { error: addError } = await supabaseAdmin.from("user_roles").insert(toAdd.map((role) => ({ user_id: data.userId, role })));
      if (addError) throw new Error("Não foi possível atribuir a permissão.");
    }
    if (toRemove.length) {
      const { error: delError } = await supabaseAdmin.from("user_roles").delete().in("id", toRemove);
      if (delError) throw new Error("Não foi possível retirar a permissão.");
    }
    return true;
  });

export const setUserPassword = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ userId: z.uuid(), password: z.string().min(8).max(72) }).parse(d))
  .handler(async ({ context, data }) => {
    await requireContentAdmin(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.auth.admin.updateUserById(data.userId, { password: data.password });
    if (error) throw new Error("Não foi possível definir a nova senha.");
    return true;
  });

export const deleteUserAccount = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ userId: z.uuid() }).parse(d))
  .handler(async ({ context, data }) => {
    await requireContentAdmin(context.supabase, context.userId);
    if (data.userId === context.userId) throw new Error("Você não pode excluir a sua própria conta.");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: projects } = await supabaseAdmin.from("client_projects").select("id").eq("client_id", data.userId).limit(1);
    if (projects?.length) throw new Error("Esta conta tem projetos contratados. Exclua ou transfira os projetos antes.");
    await supabaseAdmin.from("enrollments").delete().eq("user_id", data.userId);
    const { error } = await supabaseAdmin.auth.admin.deleteUser(data.userId);
    if (error) throw new Error("Não foi possível excluir a conta.");
    return true;
  });

/* ---------- Mensagens de contato ---------- */

/** Registra a mensagem do formulário público. Aceita no máximo cinco mensagens por hora do mesmo e-mail. */
export const sendContactMessage = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    if (data.site) return { saved: true };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { count } = await supabaseAdmin.from("contact_messages").select("id", { count: "exact", head: true }).eq("email", data.email).gte("created_at", since);
    if ((count ?? 0) >= 5) throw new Error("Recebemos várias mensagens suas há pouco. Aguarde um instante antes de enviar outra.");
    const { error } = await supabaseAdmin.from("contact_messages").insert({ name: data.nome, email: data.email, company: data.empresa, phone: data.telefone, subject: data.tipoDemanda, message: data.mensagem });
    if (error) throw new Error("Não foi possível registrar a mensagem.");
    return { saved: true };
  });

export const listMessages = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await requireContentAdmin(context.supabase, context.userId);
    const { data, error } = await context.supabase.from("contact_messages").select("id,name,email,company,phone,subject,message,handled,created_at").order("created_at", { ascending: false }).order("id").limit(200);
    if (error) throw new Error("Não foi possível carregar as mensagens.");
    return data;
  });
export const adminMessagesOptions = queryOptions({ queryKey: ["admin-messages"], queryFn: () => listMessages(), staleTime: 0 });

export const updateMessage = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ id: z.uuid(), action: z.enum(["handled", "reopen", "delete"]) }).parse(d))
  .handler(async ({ context, data }) => {
    await requireContentAdmin(context.supabase, context.userId);
    const table = context.supabase.from("contact_messages");
    const { data: rows, error } = await (data.action === "delete" ? table.delete().eq("id", data.id) : table.update({ handled: data.action === "handled" }).eq("id", data.id)).select("id");
    if (error || rows.length !== 1) throw new Error("Não foi possível atualizar a mensagem.");
    return true;
  });
