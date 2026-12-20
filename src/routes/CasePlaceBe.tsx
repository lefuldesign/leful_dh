import { createFileRoute } from "@tanstack/react-router";
import { ContentError, ContentNotFound } from "@/components/admin/ContentError";
import { loadProject } from "@/components/portal2/portfolio/loader";
import { ProjectPage } from "@/components/portal2/portfolio/ProjectPage";
import { ids } from "@/components/portal2/portfolio/catalog";
import css from "@/components/portal2/portfolio/portfolio.css?url";

export const Route = createFileRoute("/CasePlaceBe")({
  loader: ({ context }) => loadProject(context.queryClient, ids.place),
  errorComponent: ContentError,
  notFoundComponent: ContentNotFound,
  head: () => ({
    links: [{ rel: "stylesheet", href: css }],
    meta: [{ title: "Acervo | LeFul" }, { name: "robots", content: "noindex" }],
  }),
  component: () => <ProjectPage id={ids.place} />,
});
