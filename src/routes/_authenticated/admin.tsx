import { createFileRoute, Link, Outlet } from "@tanstack/react-router";

import { checkContentAdmin } from "@/lib/content.functions";
import { ContentError, ContentNotFound } from "@/components/admin/ContentError";
import { useAuth } from "@/lib/auth-context";

export const Route = createFileRoute("/_authenticated/admin")({
  beforeLoad: async () => {
    await checkContentAdmin();
  },
  errorComponent: ContentError,
  notFoundComponent: ContentNotFound,
  head: () => ({ meta: [{ name: "robots", content: "noindex, nofollow" }] }),
  component: AdminLayout,
});

function AdminLayout() {
  const { user } = useAuth();

  return (
    <div className="lf-admin-layout">
      <aside className="lf-admin-sidebar" aria-label="Navegação administrativa">
        <div className="lf-admin-sidebar-inner">
          <p className="text-uppercase small fw-bold mb-2" style={{ letterSpacing: "0.12em" }}>
            LeFul Design House
          </p>
          <h2 className="h4 fw-bold">Administração</h2>
          <p className="small lf-admin-user mb-4">{user?.email}</p>
          <nav className="nav flex-column lf-admin-nav">
            <Link
              to="/admin"
              className="nav-link"
              activeProps={{ className: "nav-link active" }}
              activeOptions={{ exact: true }}
            >
              Visão geral
            </Link>
            <Link
              to="/admin/design-system"
              className="nav-link"
              activeProps={{ className: "nav-link active" }}
            >
              Design System
            </Link>
            <Link
              to="/admin/identidade-visual"
              className="nav-link"
              activeProps={{ className: "nav-link active" }}
            >
              Identidade Visual
            </Link>
            <Link
              to="/admin/institucional"
              className="nav-link"
              activeProps={{ className: "nav-link active" }}
            >
              Institucional
            </Link>
            <Link
              to="/admin/servicos"
              className="nav-link"
              activeProps={{ className: "nav-link active" }}
            >
              Serviços
            </Link>
            <Link
              to="/admin/projetos"
              className="nav-link"
              activeProps={{ className: "nav-link active" }}
            >
              Portfólio público
            </Link>
            <Link
              to="/admin/academy"
              className="nav-link"
              activeProps={{ className: "nav-link active" }}
            >
              Academy
            </Link>
            <Link
              to="/admin/cursos"
              className="nav-link"
              activeProps={{ className: "nav-link active" }}
            >
              Cursos e aulas
            </Link>
            <Link
              to="/admin/epub"
              className="nav-link"
              activeProps={{ className: "nav-link active" }}
            >
              Conversor de livros
            </Link>
            <Link
              to="/admin/midias"
              className="nav-link"
              activeProps={{ className: "nav-link active" }}
            >
              Arquivos do site
            </Link>
            <Link
              to="/admin/mensagens"
              className="nav-link"
              activeProps={{ className: "nav-link active" }}
            >
              Mensagens
            </Link>
            <Link
              to="/admin/usuarios"
              className="nav-link"
              activeProps={{ className: "nav-link active" }}
            >
              Usuários e alunos
            </Link>
            <Link
              to="/admin/clientes"
              className="nav-link"
              activeProps={{ className: "nav-link active" }}
            >
              Workspace · Clientes
            </Link>
            <Link
              to="/admin/apresentacao"
              className="nav-link"
              activeProps={{ className: "nav-link active" }}
            >
              Apresentação
            </Link>
            <Link to="/perfil" className="nav-link" activeProps={{ className: "nav-link active" }}>
              Meu perfil
            </Link>
          </nav>
          <div className="lf-divider-dots" aria-hidden="true"></div>
          <Link to="/" className="small">
            Voltar ao site público
          </Link>
        </div>
      </aside>
      <div className="lf-admin-content">
        <Outlet />
      </div>
    </div>
  );
}
