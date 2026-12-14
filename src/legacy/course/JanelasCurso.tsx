import { Link } from "@tanstack/react-router";
import cover from "@/assets/janelas-book-cover.jpg.asset.json";
import { courseInfo, courseUnits } from "@/lib/course-janelas";

const resourceLabels: Record<string, string> = {
  video: "Vídeo-aula", podcast: "Podcast", ebook: "E-book", infographic: "Infográfico", quiz: "Quiz", forum: "Fórum",
};

export function JanelasLanding() {
  const totalLessons = courseUnits.reduce((sum, u) => sum + u.lessons, 0);
  return (
    <main className="lf-course">
      <section className="lf-course-hero">
        <div className="container py-5">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <p className="lf-kicker">LeFul Academy · Curso de extensão</p>
              <h1 className="lf-course-title">{courseInfo.title}</h1>
              <p className="lf-course-sub">{courseInfo.subtitle}</p>
              <p className="lf-course-lead">{courseInfo.description}</p>
              <dl className="lf-course-stats">
                <div><dt>{courseInfo.totalHours}h</dt><dd>carga horária</dd></div>
                <div><dt>{courseInfo.totalUnits}</dt><dd>unidades</dd></div>
                <div><dt>{totalLessons}</dt><dd>aulas</dd></div>
              </dl>
              <div className="d-flex flex-wrap gap-2"><Link to="/cadastro" className="btn btn-lg lf-btn-orange">Matricular-se gratuitamente</Link><a href="#unidades" className="btn btn-lg btn-outline-light">Explorar as unidades</a></div>
              <p className="small mt-2 mb-0">Já é aluno? <Link to="/minha-conta" className="text-white">Acompanhe seu progresso</Link></p>
            </div>
            <div className="col-lg-5 text-center">
              <img src={cover.url} alt={`Capa do livro ${courseInfo.title}`} className="lf-course-cover" fetchPriority="high" />
              <p className="lf-course-authors">{courseInfo.authors.join(" & ")}<br /><small>{courseInfo.institution}</small></p>
            </div>
          </div>
        </div>
      </section>

      <section id="unidades" className="py-5 lf-course-units">
        <div className="container">
          <p className="lf-kicker text-center">Percurso formativo</p>
          <h2 className="text-center mb-5">Cinco janelas, um percurso</h2>
          <ol className="lf-unit-list">
            {courseUnits.map((u) => (
              <li key={u.slug}>
                <Link to="/academy/janelas-para-o-futuro/$slug" params={{ slug: u.slug }} className="lf-unit-row">
                  <span className="lf-unit-num">{String(u.id).padStart(2, "0")}</span>
                  <span className="lf-unit-body">
                    <strong>{u.title}</strong>
                    <span>{u.subtitle}</span>
                  </span>
                  <span className="lf-unit-meta">{u.duration} · {u.lessons} aulas</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-5 lf-course-a11y">
        <div className="container">
          <h2 className="mb-4">Acessível por concepção</h2>
          <ul className="lf-a11y-grid">
            {courseInfo.accessibility.map((a) => <li key={a}>{a}</li>)}
          </ul>
        </div>
      </section>
    </main>
  );
}

export function JanelasUnit({ slug }: { slug: string }) {
  const index = courseUnits.findIndex((u) => u.slug === slug);
  const unit = courseUnits[index];
  if (!unit) return null;
  const prev = courseUnits[index - 1];
  const next = courseUnits[index + 1];
  return (
    <main className="lf-course">
      <section className="lf-course-hero lf-course-hero--unit">
        <div className="container py-5">
          <Link to="/academy/janelas-para-o-futuro" className="lf-back">← {courseInfo.title}</Link>
          <p className="lf-kicker mt-4">Unidade {String(unit.id).padStart(2, "0")} · {unit.duration} · {unit.lessons} aulas</p>
          <h1 className="lf-course-title">{unit.title}</h1>
          <p className="lf-course-sub">{unit.subtitle}</p>
          <p className="lf-course-lead">{unit.description}</p>
        </div>
      </section>
      <section className="py-5">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-6">
              <h2 className="h4 lf-section-mark">Tópicos</h2>
              <ol className="lf-topic-list">{unit.topics.map((t) => <li key={t}>{t}</li>)}</ol>
            </div>
            <div className="col-lg-6">
              <h2 className="h4 lf-section-mark">Objetivos de aprendizagem</h2>
              <ul className="lf-check-list">{unit.objectives.map((o) => <li key={o}>{o}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>
      <section className="py-5 lf-course-units">
        <div className="container">
          <h2 className="h4 lf-section-mark mb-4">Recursos da unidade</h2>
          <ul className="lf-resource-list">
            {unit.resources.map((r) => (
              <li key={r.id}>
                <span className={`lf-resource-type lf-resource-type--${r.type}`}>{resourceLabels[r.type] ?? r.type}</span>
                <strong>{r.title}</strong>
                <span>{r.description}</span>
                <small>{r.duration}</small>
              </li>
            ))}
          </ul>
          <h2 className="h4 lf-section-mark mt-5 mb-4">Atividades avaliativas</h2>
          <ul className="lf-resource-list">
            {unit.activities.map((a) => (
              <li key={a.id}>
                <span className="lf-resource-type">{a.type}</span>
                <strong>{a.title}</strong>
                <span>{a.description}</span>
                <small>{a.points} pontos · prazo {a.deadline}</small>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <nav className="container py-5 d-flex justify-content-between gap-3 flex-wrap" aria-label="Navegação entre unidades">
        {prev ? <Link to="/academy/janelas-para-o-futuro/$slug" params={{ slug: prev.slug }} className="btn btn-outline-dark">← {prev.title}</Link> : <span />}
        {next ? <Link to="/academy/janelas-para-o-futuro/$slug" params={{ slug: next.slug }} className="btn lf-btn-orange">{next.title} →</Link> : <Link to="/academy/janelas-para-o-futuro" className="btn lf-btn-orange">Concluir percurso</Link>}
      </nav>
    </main>
  );
}
