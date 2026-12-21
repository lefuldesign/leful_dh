import { Fold } from "./expression/Graphics";
import { ArrowRight } from "lucide-react";
import { Link } from "@/lib/legacy-router";
import {
  catalogSlug,
  servicePages,
  caseDestination,
  serviceDestination,
} from "@/lib/catalog-navigation";
import { Contact, Row, Trail } from "./Elements";
import { BrandImage } from "@/legacy/components/BrandImage";
import { groupsFor, needs, topic, summary, type Item } from "./topics";

export default function Services({
  content,
  projectContent,
}: {
  content: Record<string, Item[]>;
  projectContent: Record<string, Item[]>;
}) {
  const areas = content["areasAtuacaoData"] ?? [];
  const copy = content["pageCopy"]?.[0] ?? {};
  const additional = (content["heroItems"] ?? []).filter(
    (i) => i["link"] && i["link"] !== "/contato",
  );
  return (
    <main className="p2 servicos-page">
      <div className="p-wrap">
        <Trail />
        <header className="p-commercial p-pair">
          <div>
            <div className="vx-label">
              <p className="p-tag">Soluções</p>
              <Fold />
            </div>
            <h1>
              Qual decisão sua equipe precisa tomar<span>?</span>
            </h1>
          </div>
          <p className="p-lead">
            Talvez você precise saber por que as pessoas abandonam uma tarefa. Talvez já conheça a
            barreira e precise rever componentes ou preparar a equipe. Escolha a necessidade mais
            próxima da sua.
          </p>
        </header>
        <section aria-label="Serviços por necessidade">
          {areas.length === 0 && <p role="status">Nenhum serviço publicado no momento.</p>}
          {[...needs, "Outras soluções"].map((group, n) => {
            const matches = areas.filter((item) => groupsFor(item).includes(n));
            if (!matches.length) return null;
            return (
              <section className="p-service" key={group}>
                <h2>
                  <span>0{n + 1}</span>
                  {group}
                </h2>
                <div>
                  {matches.map((item) => {
                    const cta = item["cta"] as { link?: string; texto?: string } | undefined;
                    return (
                      <article key={String(item["id"])}>
                        <h3>{String(item["titulo"])}</h3>
                        <p>
                          {n === 2
                            ? "Como estruturar o conteúdo de um ambiente de aprendizagem?"
                            : n === 3
                              ? "Como preparar interfaces para a mediação por agentes de IA?"
                              : (topic(item)?.question ??
                                "Que necessidade sua equipe quer atender?")}
                        </p>
                        <p>{summary(item)}</p>
                        <Link className="p-note" to={`/servicos/${catalogSlug(item)}`}>
                          Conhecer o serviço{" "}
                          <span className="visually-hidden">{String(item["titulo"])}</span>
                          <ArrowRight size={18} aria-hidden />
                        </Link>
                        {cta?.link && cta.link !== "/contato" && (
                          <Link className="p-note" to={cta.link}>
                            {cta.texto || "Mais informações"}
                          </Link>
                        )}
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </section>
        <section className="p-section p-pair">
          <div>
            <p className="p-tag">{String(copy["text_002"] ?? "Outras frentes")}</p>
            <h2>
              {String(copy["text_003"] ?? "Design, tecnologia")}{" "}
              {String(copy["text_004"] ?? "e educação")}
            </h2>
          </div>
          <div>
            {servicePages.map((s) => (
              <Row key={s.to} to={s.to} label={s.title} />
            ))}
            {additional.map((i) => (
              <Row
                key={String(i["id"])}
                to={serviceDestination(i, areas)}
                label={String(i["title"])}
              />
            ))}
            {(content["cases"] ?? []).map((i) => (
              <Row
                key={String(i["id"])}
                label={String(i["titulo"])}
                to={
                  i["link"] && i["link"] !== "/projetos"
                    ? String(i["link"])
                    : caseDestination(String(i["titulo"]), projectContent["projects"] ?? [])
                }
              />
            ))}
            <Row to={String(copy["text_030"] || "/academy")} label="Explorar a Academy" />
          </div>
        </section>
      </div>
      <Contact to={String(copy["text_028"] || "/contato")} />
    </main>
  );
}

function AuditPreview() {
  return (
    <section className="p-wrap p-section">
      <p role="note" className="p-preview">
        Prévia interna S1 · Escopo proposto, sujeito à validação comercial
      </p>
      <h2>Auditoria de acessibilidade digital</h2>
      {[
        [
          "Para quem",
          "Equipes de produto, engenharia e conformidade que precisam priorizar correções em um serviço existente.",
        ],
        [
          "Escopo",
          "Escolher uma tarefa crítica e combinar quais páginas, estados, dispositivos e tecnologias assistivas entram na amostra.",
        ],
        [
          "Método",
          "Percorrer a tarefa por teclado, inspecionar o código e testar com as tecnologias acordadas. Documentar a barreira e o critério analisado.",
        ],
        [
          "Entregáveis",
          "Relatório da amostra, passos para reproduzir as barreiras e lista priorizada de recomendações.",
        ],
        [
          "Limites",
          "A análise se limita à amostra e à data do teste. Correções e reteste exigem acordo específico. Não há garantia jurídica ou certificação.",
        ],
        [
          "Referências",
          "WCAG 2.2 e ABNT NBR 17225:2025, conforme aplicabilidade definida no escopo.",
        ],
      ].map(([title, text]) => (
        <div className="p-service" key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      ))}
    </section>
  );
}
export function ServiceDetail({ item, items }: { item: Item; items: Item[] }) {
  const title = String(item["titulo"]);
  const preview =
    import.meta.env.DEV &&
    import.meta.env["VITE_PREVIEW_S1"] === "1" &&
    topic(item)?.groups.includes(0);
  return (
    <main className="p2">
      <div className="p-detail">
        <div className="p-wrap">
          <Trail title={title} />
          <header className="p-commercial">
            <p className="p-tag">{needs[groupsFor(item)[0] ?? -1] ?? "Serviço"}</p>
            <h1>{title}</h1>
            <div className="p-pair">
              <div>
                <p className="p-lead">{topic(item)?.question}</p>
                <p>{summary(item)}</p>
              </div>
              <Link className="p-action" to="/contato" state={{ assunto: title }}>
                Conversar sobre este serviço <ArrowRight aria-hidden />
              </Link>
            </div>
          </header>
        </div>
      </div>
      {typeof item["cover"] === "string" && item["cover"] && (
        <div className="p-wrap">
          <BrandImage
            key={item["cover"]}
            src={item["cover"]}
            alt={String(item["alternative"] ?? "")}
            className="img-fluid"
          />
        </div>
      )}
      {typeof item["scope"] === "string" && item["scope"] && (
        <section className="p-wrap p-section">
          <h2>Escopo</h2>
          <p>{item["scope"]}</p>
        </section>
      )}
      {Array.isArray(item["outputs"]) && item["outputs"].some(Boolean) && (
        <section className="p-wrap p-section">
          <h2>Entregáveis</h2>
          <ul>
            {item["outputs"].filter(Boolean).map((v, i) => (
              <li key={i}>{String(v)}</li>
            ))}
          </ul>
        </section>
      )}
      {preview && <AuditPreview />}
      <section className="p-tint">
        <div className="p-section p-wrap p-pair">
          <h2>Continue explorando</h2>
          <div>
            {items
              .filter((i) => i["id"] !== item["id"])
              .map((i) => (
                <Row
                  key={String(i["id"])}
                  label={String(i["titulo"])}
                  to={`/servicos/${catalogSlug(i)}`}
                />
              ))}
            <Row label="Política de acessibilidade" to="/politica" />
          </div>
        </div>
      </section>
    </main>
  );
}
