import { createFileRoute, notFound } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { publicContentOptions, groupContent } from '@/lib/content.functions';
import { findCatalogItem } from '@/lib/catalog-navigation';
import { CatalogDetail } from '@/legacy/catalog/CatalogDetail';
import { ContentError, ContentNotFound } from '@/components/admin/ContentError';
export const Route = createFileRoute('/projetos_/$slug')({
  loader: async ({ context, params }) => {
    const rows = await context.queryClient.ensureQueryData(publicContentOptions('projetos'));
    const item = findCatalogItem(groupContent(rows)['projects'] ?? [], params.slug);
    if (!item) throw notFound();
    return { title: String(item['title'] ?? 'LeFul'), description: String(item['description'] ?? ''), image: String(item['image'] ?? '') };
  },
  errorComponent: ContentError,
  notFoundComponent: ContentNotFound,
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.title} | LeFul` : 'Conteúdo não encontrado | LeFul';
    const description = loaderData?.description ?? 'Projetos e serviços da LeFul Design House.';
    return { meta: [{ title }, { name: 'description', content: description }, { property: 'og:title', content: title }, { property: 'og:description', content: description }, { property: 'og:type', content: 'article' }, { name: 'twitter:card', content: 'summary_large_image' }, ...(loaderData?.image.startsWith('https://') ? [{ property: 'og:image', content: loaderData.image }, { name: 'twitter:image', content: loaderData.image }] : []), ...(loaderData ? [] : [{ name: 'robots', content: 'noindex' }])] };
  },
  component: DetailPage,
});
function DetailPage() {
  const { slug } = Route.useParams();
  const { data } = useSuspenseQuery(publicContentOptions('projetos'));
  const items = groupContent(data)['projects'] ?? [];
  const item = findCatalogItem(items, slug);
  if (!item) return <ContentNotFound />;
  return <CatalogDetail item={item} items={items} kind="projetos" />;
}
