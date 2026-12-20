import { Fold } from "../expression/Graphics";
import { Link } from "@/lib/legacy-router";
import { type Course, type Unit, lessonKindLabels } from "@/lib/course-validation";
import { LessonMedia } from "@/legacy/course/CoursePages";
import { Access, Card } from "./Shared";
import { pilot, root, status, lessonMinutes } from "./catalog";

export function CourseLanding({ course: c }: { course: Course }) {
  const minutes = lessonMinutes(c),
    isPilot = c.slug === pilot;
  return (
    <main className="p2 ac">
      <header className="p-tint">
        <div className="p-wrap p-section">
          <Link to="/academy">← LeFul Academy</Link>
          <p className="p-tag">Curso · {status(c)}</p>
          <h1>{c.title}</h1>
          <p className="p-lead">{c.subtitle}</p>
          {isPilot ? (
            <>
              <p>
                Para estudantes, profissionais e educadores que querem identificar barreiras
                digitais e investigar como as mídias e tecnologias assistivas favorecem a inclusão.
              </p>
              <p>
                Materiais em desenvolvimento. Confira os recursos de cada aula antes de iniciar.
              </p>
              <Link to="/academy#publicacoes">Consultar o livro na bibliografia</Link>
            </>
          ) : (
            <p>{c.description}</p>
          )}
        </div>
      </header>
      <section className="p-wrap p-section">
        <Fold />
        <h2>Programa por unidade</h2>
        <p>
          {c.units.length} unidades · {c.units.flatMap((u) => u.lessons).length} aulas cadastradas
        </p>
        {c.hours > 0 && (
          <p>
            Carga cadastrada de {c.hours} horas.{" "}
            {minutes !== null && (
              <>
                As aulas listadas somam {Math.floor(minutes / 60)}h
                {String(minutes % 60).padStart(2, "0")}.{" "}
                {minutes !== c.hours * 60 &&
                  "A distribuição do tempo restante requer validação pedagógica."}
              </>
            )}
          </p>
        )}
        {!c.units.length && <p>Sem unidades para consulta.</p>}
        <div className="ac-grid">
          {c.units.map((u, i) => (
            <article key={u.id} className="ac-card">
              <div className="ac-label">
                Unidade {i + 1} · {u.duration}
              </div>
              <h3>
                <Link to={root(c) + "/" + u.slug}>{u.title}</Link>
              </h3>
              <p>{u.objectives[0] || u.subtitle}</p>
              <small>{u.lessons.length} aulas previstas</small>
            </article>
          ))}
        </div>
      </section>
      <Access />
    </main>
  );
}
export function CourseUnitPage({ course: c, unit: u }: { course: Course; unit: Unit }) {
  const i = c.units.findIndex((v) => v.id === u.id),
    prev = c.units[i - 1],
    next = c.units[i + 1];
  return (
    <main className="p2 ac">
      <header className="p-tint">
        <div className="p-wrap p-section">
          <Link to={root(c)}>← {c.title}</Link>
          <p className="p-tag">
            Unidade {i + 1} de {c.units.length} · {u.duration}
          </p>
          <h1>{u.title}</h1>
          <p className="p-lead">{u.subtitle}</p>
          <p>{u.description}</p>
          <a href="#aulas">Ir às aulas e materiais</a>
        </div>
      </header>
      <div className="p-wrap p-section ac-grid">
        {[u.objectives, u.topics].map(
          (items, j) =>
            items.length > 0 && (
              <section key={j}>
                <h2>{j ? "Tópicos" : "Objetivos de aprendizagem"}</h2>
                <ul>
                  {items.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </section>
            ),
        )}
      </div>
      <section id="aulas" className="p-tint p-section">
        <div className="p-wrap">
          <h2>Aulas e materiais</h2>
          <p>
            {u.lessons.length
              ? "Confira o formato previsto e o recurso de cada aula."
              : "Ainda não há aulas cadastradas."}
          </p>
          {u.lessons.map((l, j) => (
            <article className="ac-card" key={l.id}>
              <div className="ac-label">
                Aula {j + 1} · {lessonKindLabels[l.kind]} · {l.duration}
              </div>
              <h3>{l.title}</h3>
              <p>{l.description}</p>
              <LessonMedia lesson={l} />
            </article>
          ))}
        </div>
      </section>
      <section className="p-wrap p-section">
        <h2>Atividades do programa</h2>
        <p>
          {u.activities.length
            ? "Leia o enunciado e confirme com a equipe como realizar a atividade e receber devolutiva."
            : "Sem atividades cadastradas."}
        </p>
        <div className="ac-grid">
          {u.activities.map((a) => (
            <Card key={a.title} title={a.title} kind={a.type} state="Enunciado para consulta">
              <p>{a.description}</p>
            </Card>
          ))}
        </div>
        <nav aria-label="Sequência de estudo" className="ac-grid">
          {prev && <Link to={root(c) + "/" + prev.slug}>Anterior · {prev.title}</Link>}
          {next ? (
            <Link to={root(c) + "/" + next.slug}>Próxima unidade · {next.title} →</Link>
          ) : (
            <Link to={root(c)}>Rever programa</Link>
          )}
        </nav>
      </section>
      <Access />
    </main>
  );
}
