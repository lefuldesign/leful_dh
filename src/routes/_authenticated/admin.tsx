import { createFileRoute, Link, Outlet } from "@tanstack/react-router";

import { useAuth } from "@/lib/auth-context";

export const Route = createFileRoute("/_authenticated/admin")({
  component: AdminLayout,
});

function AdminLayout() {
  const { user } = useAuth();

  return (
    <div className="lf-admin-layout">
      <aside className="lf-admin-sidebar" aria-label="Navegação administrativa">
        <div className="lf-admin-sidebar-inner">
          <p className="text-uppercase small fw-bold mb-2" style={{ letterSpacing: "0.12em" }}>LeFul Design House</p>
          <h2 className="h4 fw-bold">Administração</h2>
          <p className="small lf-admin-user mb-4">{user?.email}</p>
          <nav className="nav flex-column lf-admin-nav">
            <Link to="/admin" className="nav-link" activeProps={{ className: "nav-link active" }} activeOptions={{ exact: true }}>Visão geral</Link>
            <Link to="/admin/design-system" className="nav-link" activeProps={{ className: "nav-link active" }}>Design System</Link>
            <Link to="/admin/identidade-visual" className="nav-link" activeProps={{ className: "nav-link active" }}>Identidade Visual</Link>
            <Link to="/perfil" className="nav-link" activeProps={{ className: "nav-link active" }}>Meu perfil</Link>
          </nav>
          <div className="lf-divider-dots" aria-hidden="true"></div>
          <Link to="/" className="small">Voltar ao site público</Link>
        </div>
      </aside>
      <div className="lf-admin-content"><Outlet /></div>
    </div>
  );
}
