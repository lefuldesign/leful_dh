export const protectedPaths = ["/admin", "/admin/design-system", "/admin/identidade-visual", "/admin/servicos", "/admin/projetos", "/admin/academy", "/perfil"] as const;

export type ProtectedPath = (typeof protectedPaths)[number];

export function getSafeRedirect(value: unknown): ProtectedPath {
  if (typeof value !== "string") return "/admin";
  const path = value.split(/[?#]/, 1)[0];
  return protectedPaths.includes(path as ProtectedPath) ? (path as ProtectedPath) : "/admin";
}
