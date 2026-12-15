import { z } from "zod";

export const roleNames = ["admin", "instructor", "client", "visitor", "student"] as const;
export type RoleName = (typeof roleNames)[number];
export const roleLabels: Record<RoleName, string> = {
  admin: "Administrador",
  instructor: "Instrutor",
  client: "Cliente",
  visitor: "Visitante convidado",
  student: "Aluno",
};
export const roleHelp: Record<RoleName, string> = {
  admin: "Acesso total ao painel.",
  instructor: "Reservado para a gestão de turmas.",
  client: "Acompanha projetos contratados e vê conteúdos reservados.",
  visitor: "Vê projetos e publicações marcados como reservados.",
  student: "Matricula-se nos cursos.",
};
export const newUserSchema = z.object({
  email: z.string().trim().email().max(200),
  name: z.string().trim().min(1).max(120),
  password: z.string().min(8).max(72),
  role: z.enum(roleNames),
});
export const rolesSchema = z.object({ userId: z.uuid(), roles: z.array(z.enum(roleNames)).max(5) });

/** Ninguém retira a própria administração nem exclui a própria conta. */
export function canChangeRoles(actorId: string, targetId: string, roles: RoleName[]): boolean {
  return actorId !== targetId || roles.includes("admin");
}

export const contactSchema = z.object({
  nome: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  empresa: z.string().trim().max(160).default(""),
  telefone: z.string().trim().max(40).default(""),
  tipoDemanda: z.string().trim().max(120).default(""),
  mensagem: z.string().trim().min(5).max(5000),
  /** Campo armadilha: pessoas não preenchem. */
  site: z.string().max(200).default(""),
});
