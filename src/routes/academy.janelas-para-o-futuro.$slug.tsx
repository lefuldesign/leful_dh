import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { JanelasUnit } from "@/legacy/course/JanelasCurso";
import { courseUnits } from "@/lib/course-janelas";

export const Route = createFileRoute("/academy/janelas-para-o-futuro/$slug")({
  loader: ({ params }) => {
    const unit = courseUnits.find((u) => u.slug === params.slug);
    if (!unit) throw notFound();
    return { title: unit.title, subtitle: unit.subtitle };
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.title} | Janelas para o Futuro` : "Unidade | Janelas para o Futuro";
    const desc = loaderData?.subtitle ?? "Unidade do curso Janelas para o Futuro.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  errorComponent: () => <div className="container py-5">Não foi possível abrir a unidade.</div>,
  notFoundComponent: () => (
    <div className="container py-5 text-center">
      <h1 className="h3">Unidade não encontrada</h1>
      <Link to="/academy/janelas-para-o-futuro">Voltar ao curso</Link>
    </div>
  ),
  component: UnitRoute,
});

function UnitRoute() {
  const { slug } = Route.useParams();
  return <JanelasUnit slug={slug} />;
}
