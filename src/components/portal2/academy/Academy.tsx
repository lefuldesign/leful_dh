import { Link } from "@/lib/legacy-router";
import type { Course } from "@/lib/course-validation";
import { Access, Card } from "./Shared";
import { root, status, neutral, program, type Entry, field, game } from "./catalog";
const cadux = "/projetos/cadux--93c0b907-73f6-471b-acd2-3128413bbe99";
const book = "/projetos/janelas--8ff0710f-17b9-4e97-b2e7-071b80dee6f6";
const sources = new Map([
  [
    "https://www.infodesign.org.br/infodesign/article/view/1238",
    [
      "Artigo",
      "Renan Binda e Vania Ribas Ulbricht · InfoDesign 22(2), 2025 · DOI 10.51358/id.v22i2.1238",
      "Como aproximar modelos teóricos e práticas lúdicas no ensino da acessibilidade digital?",
    ],
  ],
  [
    "https://rbeg.net/index.php/rbeg/article/view/193",
    [
      "Artigo",
      "Renan Binda e Vania Ulbricht · Revista Brasileira de Expressão Gráfica 12(1), 2024, p. 87–109",
      "Apresenta as cartas CADUX como recurso para discutir acessibilidade na experiência de uso.",
    ],
  ],
  [
    "https://lamid.paginas.ufsc.br/janelas-para-o-futuro/",
    [
      "Livro",
      "Renan Binda e Vania Ribas Ulbricht · UFSC, 2025 · ISBN 978-85-8328-464-2",
      "Da exclusão digital à inteligência artificial, o livro examina como as mídias podem reduzir barreiras de acesso.",
    ],
  ],
  [
    "https://lamid.paginas.ufsc.br/perspectivas-da-inclusao/",
    [
      "Capítulo 2",
      "Perspectivas da Inclusão · Pimenta Cultural, 2025 · ISBN da obra 978-85-7221-536-7",
      "Relaciona a norma brasileira de acessibilidade digital ao modelo CADUX.",
    ],
  ],
]);
function Publication({ item }: { item: Entry }) {
  const url = field(item, "link"),
    title = field(item),
    source = sources.get(url);
  if (!source)
    return (
      <Card title={title} kind="Referência" state={neutral}>
        <Link to="/contato" state={{ assunto: title }}>
          Solicitar referência de {title}
        </Link>
      </Card>
    );
  const [kind, credit, summary] = source;
  return (
    <Card kind={kind!} title={title} state="Material de leitura">
      <p>{summary}</p>
      <small>{credit}</small>
      <a href={url}>
        Consultar {kind?.toLowerCase()} na fonte <span className="visually-hidden">{title}</span>
      </a>
      {kind === "Livro" ? (
        <Link to={book}>Projeto Janelas para o Futuro</Link>
      ) : (
        <Link to={cadux}>Pesquisa e projeto CADUX</Link>
      )}
    </Card>
  );
}
const paths = [
  ["cursos", "Estudar em um curso"],
  ["workshops", "Participar de uma oficina"],
  ["publicacoes", "Consultar pesquisas"],
  ["jogos", "Explorar um jogo"],
  ["modelos", "Experimentar uma ferramenta"],
];
export default function Academy({
  courses,
  content,
}: {
  courses: Course[];
  content: Record<string, Entry[]>;
}) {
  const activities = content["workshops"] ?? [],
    workshops = activities.filter((w) => !game(w)),
    publications = content["publicacoes"] ?? [];
  return (
    <main className="p2 ac">
      <header className="p-tint" id="academy-hero">
        <div className="p-wrap p-section ac-hero">
          <div>
            <p className="p-tag">LeFul Academy</p>
            <h1 id="academy-heading">Aprender com os problemas do mundo real.</h1>
            <p className="p-lead">
              Explore cursos, publicações e experiências de aprendizagem que aproximam design,
              tecnologia, conhecimento e inclusão.
            </p>
            <a href="#metodologia">Conhecer um tema</a>
          </div>
          <svg aria-hidden="true" viewBox="0 0 400 360">
            <circle cx="286" cy="102" r="72" fill="var(--energy)" />
            {Array.from({ length: 12 }, (_, i) => (
              <path
                key={i}
                transform={`rotate(${i * 6 - 34} 186 300)`}
                d="M186 300 Q115 256 58 274 V84 Q135 73 186 110 Q242 76 314 84 V274 Q253 253 186 300 V110"
                fill="white"
                stroke={i === 11 ? "var(--ink)" : "var(--signal)"}
                strokeWidth="2.5"
              />
            ))}
          </svg>
        </div>
      </header>
      <nav aria-label="Caminhos de aprendizagem" className="ac-index p-wrap">
        {paths.map(([id, label], i) => (
          <a key={id} href={"#" + id}>
            <small>0{i + 1}</small>
            {label}
          </a>
        ))}
      </nav>
      <section id="cursos" className="p-wrap p-section">
        <h2>Cursos e percursos</h2>
        <p>
          Escolha um programa e confira os materiais de cada unidade antes de planejar seus estudos.
        </p>
        <div className="ac-grid">
          {courses
            .filter((c) => c.published)
            .map((c) => (
              <Card
                key={c.id}
                id={`curso-${c.slug}-heading`}
                kind="Curso"
                title={c.title}
                state={status(c)}
              >
                <p>{c.subtitle}</p>
                <Link to={root(c)}>Consultar {c.title}</Link>
              </Card>
            ))}
          <Card
            kind="Curso"
            id="curso-gc-heading"
            title="Gestão do Conhecimento no Setor Público"
            state={program}
          >
            <p>
              Como preservar o conhecimento de uma equipe quando as pessoas mudam de função?
              Consulte os módulos já publicados.
            </p>
            <Link to="/academy/gestao-do-conhecimento">Ver programa de gestão</Link>
          </Card>
          <Card kind="Curso" title="Design Inclusivo e Experiência do Usuário" state={program}>
            <p>
              Identifique barreiras em interfaces digitais. Parte das unidades ainda não tem página
              própria.
            </p>
            <Link to="/cursoacessibilidade">Ver programa de design inclusivo</Link>
          </Card>
        </div>
      </section>
      <section className="p-tint p-section" id="workshops">
        <div className="p-wrap">
          <h2>Oficinas e workshops</h2>
          <p>
            Para educadores e equipes que querem trabalhar um problema em grupo. Confirme formato e
            datas com a equipe.
          </p>
          <div className="ac-grid">
            {workshops.map((w) => (
              <Card
                key={field(w, "id")}
                title={field(w)}
                kind="Workshop"
                state={
                  field(w) === "Implementando a ABNT NBR 17225 com o Framework CADUX"
                    ? "Atividade orientada"
                    : neutral
                }
              >
                <Link to="/contato" state={{ assunto: field(w) }}>
                  Consultar oficina <span className="visually-hidden">{field(w)}</span>
                </Link>
              </Card>
            ))}
            <div id="metodologia">
              <h3>Como investigar uma barreira?</h3>
              <p>
                Na Design Science Research, partimos de um problema, projetamos uma solução e
                avaliamos seu uso. Conheça essa aproximação entre design e estratégia, tecnologia e
                inovação, educação e conhecimento.
              </p>
              <Link to="/servicos">Conhecer os serviços da LeFul</Link>
            </div>
          </div>
        </div>
      </section>
      <section id="publicacoes" className="p-wrap p-section">
        <h2>Publicações e pesquisa</h2>
        <p>
          Para aprofundar um tema ou preparar uma aula, consulte as fichas nas fontes originais.{" "}
          <a href="https://orcid.org/0000-0003-3432-2668">Perfil de pesquisa no ORCID</a>
        </p>
        <div className="ac-grid">
          {publications.map((p) => (
            <Publication key={field(p, "id")} item={p} />
          ))}
          <Card kind="Leitura no portal" state="Material de leitura" title="Web agêntica">
            <Link to="/academy/artigowebagentica">Ler sobre a web agêntica</Link>
          </Card>
        </div>
      </section>
      <section className="p-tint p-section" id="jogos">
        <div className="p-wrap">
          <h2>Jogos e experiências</h2>
          <div className="ac-grid">
            <Card title="Jornada da Experiência" kind="Jogo" state="Disponível para acesso">
              <p>
                Explore como decisões de projeto afetam a experiência de uso. Jogar aqui não implica
                participação em pesquisa.
              </p>
              <Link to="/jornada-da-experiencia">Abrir Jornada da Experiência</Link>
            </Card>
            {activities.filter(game).map((w) => (
              <Card
                key={field(w, "id")}
                title="Jornada da Acessibilidade"
                kind="Experiência CADUX"
                state={neutral}
              >
                <p>Investigue barreiras digitais com o repertório do CADUX.</p>
                <Link to="/contato" state={{ assunto: field(w) }}>
                  Consultar participação na Jornada da Acessibilidade
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>
      <section className="p-wrap p-section" id="modelos">
        <h2>Ferramentas e materiais</h2>
        <div className="ac-grid">
          {(content["modelos"] ?? []).map((m) => (
            <Card key={field(m, "id")} title={field(m)} kind="Modelo de referência" state={neutral}>
              {field(m).includes("CADUX") ? (
                <Link to={cadux}>Conhecer as cartas CADUX</Link>
              ) : (
                <Link to="/contato" state={{ assunto: field(m) }}>
                  Pedir orientação sobre {field(m)}
                </Link>
              )}
            </Card>
          ))}
        </div>
        <p>
          <Link to="/sobre">Conhecer a LeFul</Link> · <Link to="/projetos">Explorar projetos</Link>
        </p>
      </section>
      <Access />
    </main>
  );
}
