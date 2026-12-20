import { Fold } from "../expression/Graphics";
import { useState } from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Link } from "@/lib/legacy-router";
import { Contact, Row } from "../Elements";
import { categories, type Category, ids, type Project } from "./catalog";
import layers from "./layers.svg?url";

export function Cover({ project }: { project: Project }) {
  const [failed, setFailed] = useState(false);
  const art = failed ? undefined : project.art;
  return (
    <div className="pf-cover" data-art={art} aria-hidden="true">
      {art === "cards" ? (
        <img src={layers} alt="" width="720" height="360" onError={() => setFailed(true)} />
      ) : art ? (
        <svg viewBox="0 0 720 360" fill="none" preserveAspectRatio="xMidYMid slice">
          {Array.from({ length: 26 }, (_, i) =>
            art === "pages" ? (
              <path
                key={i}
                d={`M100 ${35 + i * 10} Q260 ${-45 + i * 10} 360 ${92 + i * 10} Q460 ${-45 + i * 10} 620 ${35 + i * 10}`}
                stroke="currentColor"
                strokeWidth="4"
              />
            ) : art === "grid" ? (
              <rect
                key={i}
                x={150 + i * 8}
                y={-30 + i * 8}
                width={420 - 16 * i}
                height={420 - 16 * i}
                transform={`rotate(${i * 3} 360 180)`}
                stroke="currentColor"
                strokeWidth="3"
              />
            ) : (
              <path
                key={i}
                d={`M-30 ${i * 11} C215 ${550 - i * 13} 495 ${-190 + i * 13} 750 ${360 - i * 11}`}
                stroke="currentColor"
                strokeWidth="4"
              />
            ),
          )}
        </svg>
      ) : (
        <span>{project.name}</span>
      )}
    </div>
  );
}
function PreviewNote() {
  return (
    <p className="p-preview">Prévia editorial interna · Nome, autoria e estágio em validação</p>
  );
}
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="pf-card">
      <Cover project={project} />
      {project.id === ids.place && <PreviewNote />}
      <div className="vx-label">
        <p className="p-tag">{categories[project.category]}</p>
        <Fold reverse />
      </div>
      <h3>
        <Link to={project.url}>
          {project.name}
          <ArrowUpRight aria-hidden />
        </Link>
      </h3>
      <p>{project.summary}</p>
      {project.contribution && <p>{project.contribution}</p>}
    </article>
  );
}
function Trail({ name }: { name?: string }) {
  return (
    <nav className="p-trail" aria-label="Navegação estrutural">
      <Link to="/">Início</Link> /{" "}
      {name ? (
        <>
          <Link to="/projetos">Portfólio</Link> / <span aria-current="page">{name}</span>
        </>
      ) : (
        <span aria-current="page">Portfólio</span>
      )}
    </nav>
  );
}
export function Portfolio({
  projects,
  active,
  select,
}: {
  projects: Project[];
  active: Category | "all";
  select: (key: Category | "all") => void;
}) {
  const featured = projects.filter((item) => item.featured);
  const visible = projects.filter((item) =>
    active === "all" ? !item.featured : item.category === active,
  );
  const count = visible.length;
  return (
    <main className="p2 pf">
      <div className="p-wrap">
        <Trail />
        <header className="pf-intro">
          <div>
            <div className="vx-label">
              <p className="p-tag">Portfólio</p>
              <Fold reverse />
            </div>
            <h1>
              Projetos que conectam pessoas, tecnologia e conhecimento<span>.</span>
            </h1>
          </div>
          <p className="p-lead">
            Conheça iniciativas que transformam perguntas de pesquisa, desafios de organizações e
            necessidades de uso em experiências, ferramentas e soluções.
          </p>
        </header>
        {active === "all" && featured.length > 0 && (
          <section>
            <h2>Projetos em destaque</h2>
            <div className="pf-grid">
              {featured.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </section>
        )}
        <section className="pf-index" aria-labelledby="pf-title">
          <h2 id="pf-title">Explore o acervo</h2>
          <div role="group" aria-label="Filtrar por categoria" className="pf-filter">
            {(["all", ...Object.keys(categories)] as Array<Category | "all">).map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={active === key}
                aria-controls="pf-results"
                onClick={() => select(key)}
              >
                {key === "all" ? "Todos" : categories[key]}
              </button>
            ))}
          </div>
          <div id="pf-results">
            <p role="status" aria-atomic="true">
              {count === 0
                ? "Nenhum trabalho disponível nesta seleção."
                : count === 1
                  ? "1 trabalho"
                  : `${count} trabalhos`}
              {active !== "all" && ` · ${categories[active]}`}
            </p>
            <div className="pf-grid">
              {visible.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>
      </div>
      <section className="p-tint">
        <div className="p-wrap p-section p-pair">
          <div>
            <p className="p-tag">Três competências</p>
            <h2>Da pesquisa à prática</h2>
            <p>
              Uma barreira digital pode pedir uma mudança no código, uma escolha de design e uma
              nova forma de ensinar a tarefa. Cada trabalho reúne essas competências de um jeito
              diferente.
            </p>
          </div>
          <div>
            <Row
              to="/servicos"
              label="Tecnologia e design"
              description="Conhecer as soluções para avaliar e criar serviços"
            />
            <Row
              to="/academy"
              label="Educação e pesquisa"
              description="Explorar publicações e percursos de aprendizagem"
            />
            <Row
              to="/jornada-da-experiencia"
              label="Jornada da Experiência"
              description="Jogo independente sobre decisões de experiência de uso"
            />
          </div>
        </div>
      </section>
      <Contact
        title="Sua organização enfrenta um desafio parecido?"
        body="Conte qual tarefa precisa melhorar e quem participa dela."
      />
    </main>
  );
}
export function ProjectDetail({
  project,
  projects,
}: {
  project: Project | null;
  projects: Project[];
}) {
  if (!project)
    return (
      <main className="p2 pf">
        <div className="p-wrap">
          <Trail name="Acervo" />
          <div className="p-section">
            <h1>Ficha em revisão</h1>
            <p>O relato completo ainda não está disponível para consulta.</p>
            <Link className="p-action" to="/projetos">
              Explorar o portfólio
            </Link>
          </div>
        </div>
      </main>
    );
  const related = projects.filter((p) => project.related?.includes(p.id));
  return (
    <main className="p2 pf">
      <div className="p-wrap">
        <Trail name={project.name} />
        {project.id === ids.place && <PreviewNote />}
        <header className="pf-detail p-pair">
          <div>
            <div className="vx-label">
              <p className="p-tag">{categories[project.category]}</p>
              <Fold reverse />
            </div>
            <h1>{project.name}</h1>
            <p className="p-lead">{project.summary}</p>
          </div>
          <Cover project={project} />
        </header>
        {[
          ["Pergunta de projeto", project.question],
          ["Abordagem", project.approach],
          ["Contribuição da LeFul", project.contribution],
          ["No acervo", project.evidence],
          ["Créditos", project.credits],
        ].map(
          ([title, body]) =>
            body && (
              <section className="p-pair pf-block" key={title}>
                <h2>{title}</h2>
                <p>{body}</p>
              </section>
            ),
        )}
        <section className="p-pair pf-block">
          <h2>Conexões</h2>
          <div>
            {related.map((p) => (
              <Row key={p.id} label={p.name} description={p.summary} to={p.url} />
            ))}
            {project.reading && <Row to={project.reading[1]} label={project.reading[0]} />}
            {project.service ? (
              <Row to={project.service[1]} label={project.service[0]} />
            ) : (
              <Row to="/servicos" label="Conhecer as soluções da LeFul" />
            )}
          </div>
        </section>
      </div>
      <section className="p-contact">
        <div className="p-wrap p-pair">
          <h2>Vamos discutir uma necessidade semelhante?</h2>
          <Link className="p-action" to="/contato" state={{ assunto: project.name }}>
            Conversar sobre este tema <ArrowRight aria-hidden />
          </Link>
        </div>
      </section>
    </main>
  );
}
