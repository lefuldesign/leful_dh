import { createFileRoute } from "@tanstack/react-router";
import { ContentError, ContentNotFound } from "@/components/admin/ContentError";
import { loadProject } from "@/components/portal2/portfolio/loader";
import { ProjectPage } from "@/components/portal2/portfolio/ProjectPage";
import { ids } from "@/components/portal2/portfolio/catalog";
import css from "@/components/portal2/portfolio/portfolio.css?url";
const projectId = (slug: string) => slug.split("--").pop() ?? "";
export const Route = createFileRoute("/projetos_/$slug")({
  loader: ({ context, params }) => loadProject(context.queryClient, projectId(params.slug)),
  errorComponent: ContentError,
  notFoundComponent: ContentNotFound,
  head: ({ loaderData, params }) => {
    const title = loaderData ? loaderData.title + " | LeFul" : "Conteúdo não encontrado | LeFul";
    const description = loaderData?.description ?? "Portfólio da LeFul Design House.";
    return {
      links: [{ rel: "stylesheet", href: css }],
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
        ...(!loaderData || loaderData.hidden || projectId(params.slug) === ids.place
          ? [{ name: "robots", content: "noindex" }]
          : []),
      ],
    };
  },
  component: DetailPage,
});
function DetailPage() {
  const { slug } = Route.useParams();
  return <ProjectPage id={projectId(slug)} />;
}
