import { createFileRoute, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { publicContentOptions, groupContent } from "@/lib/content.functions";
import { findCatalogItem } from "@/lib/catalog-navigation";
import { ServiceDetail } from "@/components/portal2/Services";
import { summary } from "@/components/portal2/topics";
import { ContentError, ContentNotFound } from "@/components/admin/ContentError";
export const Route = createFileRoute("/servicos_/$slug")({
  loader: async ({ context, params }) => {
    const rows = await context.queryClient.ensureQueryData(publicContentOptions("servicos"));
    const item = findCatalogItem(groupContent(rows)["areasAtuacaoData"] ?? [], params.slug);
    if (!item) throw notFound();
    return { title: String(item["titulo"] ?? "LeFul"), description: summary(item) };
  },
  errorComponent: ContentError,
  notFoundComponent: ContentNotFound,
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.title} | LeFul` : "Conteúdo não encontrado | LeFul";
    const description = loaderData?.description ?? "Projetos e serviços da LeFul Design House.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  component: DetailPage,
});
function DetailPage() {
  const { slug } = Route.useParams();
  const { data } = useSuspenseQuery(publicContentOptions("servicos"));
  const items = groupContent(data)["areasAtuacaoData"] ?? [];
  const item = findCatalogItem(items, slug);
  if (!item) return <ContentNotFound />;
  return <ServiceDetail item={item} items={items} />;
}
