import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { BrandImage } from "@/legacy/components/BrandImage";
import { lessonKindLabels, quizScore, type Course, type Lesson, type Unit } from "@/lib/course-validation";
import { embedVideoUrl, sanitizeSlideHtml } from "@/lib/portal-validation";

const two = (n: number) => String(n).padStart(2, "0");
const lessonTotal = (u: Unit) => u.lesson_count || u.lessons.length;

export function CourseLanding({ course }: { course: Course }) {
  const totalLessons = course.units.reduce((sum, u) => sum + lessonTotal(u), 0);
  return (
    <main className="lf-course">
      <section className="lf-course-hero">
        <div className="container py-5">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <p className="lf-kicker">LeFul Academy · Curso de extensão</p>
              <h1 className="lf-course-title">{course.title}</h1>
              {course.subtitle && <p className="lf-course-sub">{course.subtitle}</p>}
              <p className="lf-course-lead">{course.description}</p>
              <dl className="lf-course-stats">
                {course.hours > 0 && <div><dt>{course.hours}h</dt><dd>carga horária</dd></div>}
                <div><dt>{course.units.length}</dt><dd>unidades</dd></div>
                {totalLessons > 0 && <div><dt>{totalLessons}</dt><dd>aulas</dd></div>}
              </dl>
              <div className="d-flex flex-wrap gap-2">
                <Link to="/cadastro" className="btn btn-lg lf-btn-orange">Matricular-se gratuitamente</Link>
                <a href="#unidades" className="btn btn-lg btn-outline-light">Explorar as unidades</a>
              </div>
              <p className="small mt-2 mb-0">Já é aluno? <Link to="/minha-conta" className="text-white">Acompanhe seu progresso</Link></p>
            </div>
            <div className="col-lg-5 text-center">
              <BrandImage src={course.cover_url} alt={`Capa de ${course.title}`} className="lf-course-cover" fetchPriority="high" />
              {(course.authors || course.institution) && (
                <p className="lf-course-authors">{course.authors}<br /><small>{course.institution}</small></p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section id="unidades" className="py-5 lf-course-units">
        <div className="container">
          <p className="lf-kicker text-center">Percurso formativo</p>
          <h2 className="text-center mb-5">Unidades do curso</h2>
          {course.units.length === 0 ? <p className="text-center">As unidades deste curso estão em preparação.</p> : (
            <ol className="lf-unit-list">
              {course.units.map((u, i) => (
                <li key={u.id}>
                  <Link to="/academy/cursos/$curso/$unidade" params={{ curso: course.slug, unidade: u.slug }} className="lf-unit-row">
                    <span className="lf-unit-num">{two(i + 1)}</span>
                    <span className="lf-unit-body"><strong>{u.title}</strong><span>{u.subtitle}</span></span>
                    <span className="lf-unit-meta">{[u.duration, lessonTotal(u) ? `${lessonTotal(u)} aulas` : ""].filter(Boolean).join(" · ")}</span>
                  </Link>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>

      {course.accessibility.length > 0 && (
        <section className="py-5 lf-course-a11y">
          <div className="container">
            <h2 className="mb-4">Acessível por concepção</h2>
            <ul className="lf-a11y-grid">{course.accessibility.map((a) => <li key={a}>{a}</li>)}</ul>
          </div>
        </section>
      )}
    </main>
  );
}

function Quiz({ lesson }: { lesson: Lesson }) {
  const [answers, setAnswers] = useState<(number | undefined)[]>([]);
  const [checked, setChecked] = useState(false);
  const complete = lesson.quiz.every((_, i) => answers[i] !== undefined);
  return (
    <form className="lf-lesson-media lf-quiz" onSubmit={(e) => { e.preventDefault(); setChecked(true); }}>
      {lesson.quiz.map((q, qi) => (
        <fieldset key={qi} className="mb-3">
          <legend className="h6">{qi + 1}. {q.question}</legend>
          {q.options.map((option, oi) => {
            const id = `q-${lesson.id}-${qi}-${oi}`;
            const right = checked && oi === q.answer;
            const wrong = checked && answers[qi] === oi && oi !== q.answer;
            return (
              <div className="form-check" key={oi}>
                <input className="form-check-input" type="radio" id={id} name={`q-${lesson.id}-${qi}`} checked={answers[qi] === oi}
                  onChange={() => { setChecked(false); setAnswers((a) => { const next = [...a]; next[qi] = oi; return next; }); }} />
                <label className="form-check-label" htmlFor={id}>
                  {option}{right && <strong className="text-success"> · correta</strong>}{wrong && <strong className="text-danger"> · sua resposta</strong>}
                </label>
              </div>
            );
          })}
        </fieldset>
      ))}
      <button type="submit" className="btn btn-outline-dark" disabled={!complete}>Conferir respostas</button>
      {checked && <p role="status" className="fw-semibold mt-3 mb-0">Você acertou {quizScore(lesson.quiz, answers)}% das questões.</p>}
    </form>
  );
}

const Pending = () => <p className="lf-resource-pending lf-lesson-media mb-0">Material em preparação <small>· Indisponível</small></p>;
const TextBody = ({ html }: { html: string }) => <div className="lf-lesson-media lf-lesson-text" dangerouslySetInnerHTML={{ __html: sanitizeSlideHtml(html) }} />;

function LessonMedia({ lesson }: { lesson: Lesson }) {
  if (lesson.kind === "quiz") return lesson.quiz.length ? <Quiz lesson={lesson} /> : <Pending />;
  if (lesson.kind === "text" || !lesson.media_url) return lesson.body.trim() ? <TextBody html={lesson.body} /> : <Pending />;
  if (lesson.kind === "video") {
    const embed = embedVideoUrl(lesson.media_url);
    if (!embed) return <Pending />;
    return embed.kind === "iframe"
      ? <div className="lf-lesson-media ratio ratio-16x9"><iframe src={embed.src} title={lesson.title} loading="lazy" allow="fullscreen; picture-in-picture" allowFullScreen /></div>
      : <video className="lf-lesson-media w-100" controls preload="none" src={embed.src} aria-label={lesson.title} />;
  }
  if (lesson.kind === "podcast") return <audio className="lf-lesson-media w-100" controls preload="none" src={lesson.media_url} aria-label={lesson.title} />;
  if (lesson.kind === "infographic" && /\.(png|jpe?g|webp|gif)(\?|$)/i.test(lesson.media_url)) return <img className="lf-lesson-media img-fluid" src={lesson.media_url} alt={lesson.description || lesson.title} loading="lazy" />;
  return <p className="lf-lesson-media mb-0"><a className="btn btn-outline-dark" href={lesson.media_url} target="_blank" rel="noopener noreferrer">Abrir {lessonKindLabels[lesson.kind].toLowerCase()}</a></p>;
}

export function CourseUnitPage({ course, unit }: { course: Course; unit: Unit }) {
  const index = course.units.findIndex((u) => u.id === unit.id);
  const prev = course.units[index - 1];
  const next = course.units[index + 1];
  const count = lessonTotal(unit);
  return (
    <main className="lf-course">
      <section className="lf-course-hero lf-course-hero--unit">
        <div className="container py-5">
          <Link to="/academy/cursos/$curso" params={{ curso: course.slug }} className="lf-back">← {course.title}</Link>
          <p className="lf-kicker mt-4">{[`Unidade ${two(index + 1)}`, unit.duration, count ? `${count} aulas` : ""].filter(Boolean).join(" · ")}</p>
          <h1 className="lf-course-title">{unit.title}</h1>
          {unit.subtitle && <p className="lf-course-sub">{unit.subtitle}</p>}
          <p className="lf-course-lead">{unit.description}</p>
        </div>
      </section>
      {(unit.topics.length > 0 || unit.objectives.length > 0) && (
        <section className="py-5">
          <div className="container">
            <div className="row g-5">
              {unit.topics.length > 0 && <div className="col-lg-6"><h2 className="h4 lf-section-mark">Tópicos</h2><ol className="lf-topic-list">{unit.topics.map((t) => <li key={t}>{t}</li>)}</ol></div>}
              {unit.objectives.length > 0 && <div className="col-lg-6"><h2 className="h4 lf-section-mark">Objetivos de aprendizagem</h2><ul className="lf-check-list">{unit.objectives.map((o) => <li key={o}>{o}</li>)}</ul></div>}
            </div>
          </div>
        </section>
      )}
      <section className="py-5 lf-course-units">
        <div className="container">
          <h2 className="h4 lf-section-mark mb-4">Aulas e recursos da unidade</h2>
          {unit.lessons.length === 0 ? <p>As aulas desta unidade estão em preparação.</p> : (
            <ul className="lf-resource-list">
              {unit.lessons.map((l) => (
                <li key={l.id}>
                  <span className={`lf-resource-type lf-resource-type--${l.kind}`}>{lessonKindLabels[l.kind]}</span>
                  <strong>{l.title}</strong>
                  <span>{l.description}</span>
                  <small>{l.duration}</small>
                  <LessonMedia lesson={l} />
                </li>
              ))}
            </ul>
          )}
          {unit.activities.length > 0 && (
            <>
              <h2 className="h4 lf-section-mark mt-5 mb-4">Atividades avaliativas</h2>
              <ul className="lf-resource-list">
                {unit.activities.map((a) => (
                  <li key={a.title}>
                    <span className="lf-resource-type">{a.type}</span>
                    <strong>{a.title}</strong>
                    <span>{a.description}</span>
                    <small>{[a.points ? `${a.points} pontos` : "", a.deadline ? `prazo ${a.deadline}` : ""].filter(Boolean).join(" · ")}</small>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>
      <nav className="container py-5 d-flex justify-content-between gap-3 flex-wrap" aria-label="Navegação entre unidades">
        {prev ? <Link to="/academy/cursos/$curso/$unidade" params={{ curso: course.slug, unidade: prev.slug }} className="btn btn-outline-dark">← {prev.title}</Link> : <span />}
        {next ? <Link to="/academy/cursos/$curso/$unidade" params={{ curso: course.slug, unidade: next.slug }} className="btn lf-btn-orange">{next.title} →</Link> : <Link to="/academy/cursos/$curso" params={{ curso: course.slug }} className="btn lf-btn-orange">Concluir percurso</Link>}
      </nav>
    </main>
  );
}
