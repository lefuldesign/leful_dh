import { LocalStudy } from "./expression/Concepts";
import { Link } from "@/lib/legacy-router";
import { institutionalConfig } from "@/lib/institutional-config";
import { Structure } from "./Structure";
import { Action, Contact, Row } from "./Elements";

const pillars = [
  [
    "Tecnologia e inovação",
    "Como funciona?",
    "Experimentamos interfaces, sistemas e protótipos para verificar ideias em uso.",
  ],
  [
    "Design e estratégia",
    "Para quem?",
    "Investigamos a experiência das pessoas para orientar escolhas de marca, serviço e produto.",
  ],
  [
    "Educação e conhecimento",
    "O que fica?",
    "Transformamos decisões de projeto em práticas que outras pessoas podem aprender e compartilhar.",
  ],
];
const fields = institutionalConfig.home.sections["pageCopy"]?.fields ?? [];
export default function Home({ pageText }: { pageText: Record<string, string> }) {
  // Keep edited CMS fragments together, while replacing only the unedited legacy copy.
  const copy = (start: number, end: number, fallback: string) => {
    const group = fields.slice(start - 1, end);
    return group.some((f) => pageText[f.key] !== undefined && pageText[f.key] !== f.default)
      ? group
          .map((f) => pageText[f.key] ?? f.default)
          .join(" ")
          .replace(/ ([,.])/g, "$1")
      : fallback;
  };
  const heading = copy(1, 4, "A LeFul Design House é uma casa de projetos");
  const services = pageText["text_058"] || "/servicos";
  const projects = pageText["text_023"] || "/projetos";
  const message = (
    <>
      {" "}
      <p className="p-tag">Design · Tecnologia · Educação</p>
      <h1>
        {heading}
        {!/[.!?]$/.test(heading) && <span>.</span>}
      </h1>
      <p className="p-lead">
        {copy(
          5,
          11,
          "Projetamos serviços, produtos digitais e experiências de aprendizagem com as pessoas que vão usá-los.",
        )}
      </p>
      <div className="p-actions">
        <Action to={services}>{copy(59, 59, "Conhecer os serviços")}</Action>
        <Action secondary to={projects}>
          {copy(24, 24, "Explorar projetos")}
        </Action>
      </div>
    </>
  );
  const original = (
    <div className="p-wrap p-intro">
      <div>{message}</div>
      <Structure />
    </div>
  );
  return (
    <main className="p2 p-home">
      {import.meta.env.DEV ? <LocalStudy original={original}>{message}</LocalStudy> : original}
      <section className="p-dark">
        <div className="p-wrap p-section">
          <p className="p-tag">{copy(39, 39, "Três pilares")}</p>
          <h2>{copy(45, 46, "Uma casa, três perspectivas.")}</h2>
          <div className="p-pillars">
            {pillars.map(([name, q, text], i) => (
              <div key={name}>
                <span>
                  0{i + 1} / {q}
                </span>
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <p>{copy(40, 43, "")}</p>
          <Link to={pageText["text_012"] || "/manifesto"}>{copy(13, 13, "Ler o manifesto")} ↗</Link>
        </div>
      </section>
      <section className="p-wrap p-section p-pair">
        <div>
          <p className="p-tag">Soluções</p>
          <h2>{copy(47, 49, "O que sua equipe precisa fazer agora?")}</h2>
        </div>
        <div>
          {[
            "Avaliar um serviço",
            "Criar ou rever uma experiência",
            "Desenvolver a equipe",
            "Investigar barreiras de acesso",
          ].map((label, i) => (
            <Row key={label} label={copy(50 + i * 2, 51 + i * 2, label)} to={services} />
          ))}
          <Link className="p-note" to={pageText["text_060"] || "/politica"}>
            {copy(61, 61, "Consultar a política de acessibilidade")}
          </Link>
        </div>
      </section>
      <section className="p-tint">
        <div className="p-wrap p-section p-pair">
          <div>
            <p className="p-tag">Portfólio</p>
            <h2>{copy(14, 14, "Design e tecnologia sob medida")}</h2>
          </div>
          <div>
            <p>
              {copy(
                15,
                22,
                "Uma inscrição que não termina, uma interface difícil de manter, um serviço que muda de linguagem a cada canal. Veja como uma pergunta de projeto orienta a escolha de métodos e materiais.",
              )}
            </p>
            <Action to={projects}>Conhecer o portfólio</Action>
          </div>
        </div>
      </section>
      <section className="p-wrap p-section p-pair">
        <div>
          <p className="p-tag">LeFul Academy</p>
          <h2>{copy(25, 25, "O conhecimento que nasce nos projetos")}</h2>
          <p>
            {copy(
              26,
              36,
              "Uma pergunta de pesquisa pode virar uma atividade de formação. Uma experiência em sala pode revelar uma nova questão de design.",
            )}
          </p>
          <Action secondary to={pageText["text_037"] || "/academy"}>
            {copy(38, 38, "Explorar a Academy")}
          </Action>
        </div>
        <div>
          <Row
            to="/academy/cursos/janelas-para-o-futuro"
            label="Cursos"
            description="Consultar o programa de Janelas para o Futuro"
          />
          <Row
            to="/academy"
            label="Publicações"
            description="Explorar livros, artigos e pesquisa aplicada"
          />
          <Row
            to="/jornada-da-experiencia"
            label="Experiências interativas"
            description="Jornada da Experiência, jogo sobre decisões de experiência de uso"
          />
        </div>
      </section>
      <Contact
        title={copy(62, 64, "Que projeto você tem em mente?")}
        body={copy(65, 65, "Conte o que acontece hoje, quem participa e o que precisa mudar.")}
        to={pageText["text_066"] || "/contato"}
        label={copy(67, 67, "Conversar sobre um projeto")}
      />
    </main>
  );
}
