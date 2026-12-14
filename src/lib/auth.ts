export const protectedPaths = ["/minha-conta", "/cliente", "/admin", "/admin/design-system", "/admin/identidade-visual", "/admin/servicos", "/admin/projetos", "/admin/academy", "/admin/clientes", "/admin/apresentacao", "/perfil"] as const;

export type ProtectedPath = (typeof protectedPaths)[number];

/** Destino seguro após o login; por padrão a conta do usuário, que encaminha cada perfil. */
export function getSafeRedirect(value: unknown): ProtectedPath {
  if (typeof value !== "string") return "/minha-conta";
  const path = value.split(/[?#]/, 1)[0];
  return protectedPaths.includes(path as ProtectedPath) ? (path as ProtectedPath) : "/minha-conta";
}
