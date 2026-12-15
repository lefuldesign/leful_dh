import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ContentError, ContentNotFound } from "@/components/admin/ContentError";
import { BrandImage } from "@/legacy/components/BrandImage";
import { contentConfig } from "@/lib/content-config";
import { restrictedContentOptions } from "@/lib/content.functions";
import { contentTitle, isSafeLink, readField } from "@/lib/content-validation";

export const Route = createFileRoute("/_authenticated/conteudos-reservados")({
  loader: ({ context }) => context.queryClient.ensureQueryData(restrictedContentOptions),
  head: () => ({ meta: [
    { title: "Conteúdos reservados | LeFul" },
    { name: "description", content: "Projetos e publicações da LeFul disponíveis para convidados." },
    { property: "og:title", content: "Conteúdos reservados | LeFul" },
    { property: "og:description", content: "Projetos e publicações da LeFul disponíveis para convidados." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  errorComponent: ContentError,
  notFoundComponent: ContentNotFound,
  component: ReservedPage,
});

function ReservedPage() {
  const { data } = useSuspenseQuery(restrictedContentOptions);
  return (
    <main>
      <section className="lf-portal-hero">
        <div className="container">
          <span className="lf-kicker">Acesso reservado</span>
          <h1 className="display-6 mt-2">Conteúdos reservados</h1>
          <p className="lead mb-0">Projetos e publicações que a LeFul compartilha apenas com convidados.</p>
        </div>
      </section>
      <div className="container py-5">
        {data.length === 0 ? (
          <p>Não há conteúdos reservados disponíveis para a sua conta no momento. <Link to="/minha-conta">Voltar à minha conta</Link></p>
        ) : data.map((row) => {
          const content = row.content && typeof row.content === "object" && !Array.isArray(row.content) ? (row.content as Record<string, unknown>) : {};
          const section = contentConfig[row.page].sections[row.section];
          const title = contentTitle(row.page, row.section, content);
          return (
            <article key={row.id} className="border-top border-dark py-4">
              <p className="lf-kicker mb-1">{row.page === "projetos" ? "Projeto" : "Academy"} · {section?.label}</p>
              <h2 className="h3">{title}</h2>
              <dl className="row mb-0">
                {(section?.fields ?? []).map((field) => {
                  const value = readField(content, field.key);
                  const text = Array.isArray(value) ? "" : String(value ?? "").trim();
                  if (field.key === section?.titleKey || ["icon", "style", "color"].includes(field.kind)) return null;
                  if (Array.isArray(value) ? value.length === 0 : !text) return null;
                  const isImage = field.kind === "https" && /imagem|foto|capa/i.test(field.label);
                  return (
                    <div className="col-12 mb-2" key={field.key}>
                      <dt className="small text-uppercase text-muted">{field.label}</dt>
                      <dd className="mb-0">
                        {Array.isArray(value) ? <ul className="mb-0">{value.map((item) => <li key={String(item)}>{String(item)}</li>)}</ul>
                          : isImage ? <BrandImage src={text} alt={title} className="img-fluid" loading="lazy" style={{ maxWidth: 560 }} />
                          : (field.kind === "https" || field.kind === "link") && isSafeLink(text) ? <a href={text} {...(text.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{text}</a>
                          : <span style={{ whiteSpace: "pre-wrap" }}>{text}</span>}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </article>
          );
        })}
      </div>
    </main>
  );
}
