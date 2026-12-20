import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
export function WorkspacePending() {
  return (
    <p role="status" className="container py-5">
      Carregando sua área…
    </p>
  );
}
export function WorkspaceHeading({
  title,
  children,
  account = false,
}: {
  title: string;
  children: ReactNode;
  account?: boolean;
}) {
  return (
    <header className="p-tint">
      <div className="p-wrap ws-heading">
        {!account && <Link to="/minha-conta">← Minha conta</Link>}
        <p className="p-tag">{account ? "Portal LeFul" : "Área do cliente"}</p>
        <h1>{title}</h1>
        {children}
      </div>
    </header>
  );
}
export function AccountLinks({ roles }: { roles: string[] }) {
  return (
    <nav aria-label="Meus espaços" className="ws-links">
      <a href="#cursos-title">Aprendizagem e cursos</a>
      {roles.includes("client") && <Link to="/cliente">LeFul Workspace</Link>}
      {roles.some((r) => ["admin", "client", "visitor"].includes(r)) && (
        <Link to="/conteudos-reservados">Conteúdos reservados</Link>
      )}
      {roles.includes("admin") && <Link to="/admin">Painel administrativo</Link>}
      <Link to="/perfil">Dados pessoais</Link>
    </nav>
  );
}
