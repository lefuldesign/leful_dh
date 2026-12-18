import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import ContentManager from "@/components/admin/ContentManager";
import { ContentError, ContentNotFound } from "@/components/admin/ContentError";
import { contentConfig } from "@/lib/content-config";
import { institutionalPages, type InstitutionalPage } from "@/lib/institutional-config";
import { adminContentOptions } from "@/lib/content.functions";

const selectedPage = (value?: string): InstitutionalPage => institutionalPages.find((p) => p === value) ?? "home";
export const Route = createFileRoute("/_authenticated/admin/institucional")({
  validateSearch: z.object({ pagina: z.string().optional() }),
  loaderDeps: ({ search }) => ({ page: selectedPage(search.pagina) }),
  loader: ({ context, deps }) => context.queryClient.ensureQueryData(adminContentOptions(deps.page)),
  head: () => ({ meta: [
    { title: "Institucional | Administração LeFul" },
    { name: "description", content: "Edição unificada de Início, Sobre, Manifesto e Contato." },
    { property: "og:title", content: "Institucional | LeFul" },
    { property: "og:description", content: "Gestão editorial das páginas institucionais." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  errorComponent: ContentError,
  notFoundComponent: ContentNotFound,
  component: InstitutionalManager,
});
function InstitutionalManager() {
  const page = selectedPage(Route.useSearch().pagina);
  return <>
    <header className="container-fluid px-lg-5 pt-5">
      <span className="lf-badge lf-badge-blue">Gestão editorial</span>
      <h1 className="display-6 fw-bold mt-3">Institucional</h1>
      <p className="lead">Edite o conteúdo sem alterar a composição visual da LeFul.</p>
      <p className="small text-muted">Salve ou cancele a edição antes de trocar de página. Alterações não salvas são descartadas.</p>
      <nav className="nav nav-pills flex-wrap gap-2" aria-label="Páginas institucionais">
        {institutionalPages.map((p) => <Link key={p} to="/admin/institucional" search={{ pagina: p }} className={`nav-link ${p === page ? "active" : ""}`} aria-current={p === page ? "page" : undefined}>{contentConfig[p].label}</Link>)}
      </nav>
    </header>
    <ContentManager key={page} page={page} />
  </>;
}
