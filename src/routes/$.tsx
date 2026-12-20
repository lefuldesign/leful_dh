import { createFileRoute, Link, notFound } from "@tanstack/react-router";
export const Route = createFileRoute("/$")({
  head: () => ({
    meta: [{ title: "Página não encontrada | LeFul" }, { name: "robots", content: "noindex" }],
  }),
  loader: () => {
    throw notFound();
  },
  notFoundComponent: MissingPage,
});
function MissingPage() {
  return (
    <main className="lf-feedback">
      <p className="lf-kicker text-dark">LeFul · 404</p>
      <h1>Página não encontrada</h1>
      <p>
        Este endereço não está disponível. Continue explorando os serviços, projetos e cursos da
        LeFul.
      </p>
      <nav
        className="d-flex flex-wrap gap-3 justify-content-center"
        aria-label="Continue explorando"
      >
        <Link to="/servicos" className="btn btn-outline-primary">
          Serviços
        </Link>
        <Link to="/projetos" className="btn btn-outline-primary">
          Projetos
        </Link>
        <Link to="/academy" className="btn btn-dark">
          Academy
        </Link>
      </nav>
    </main>
  );
}
