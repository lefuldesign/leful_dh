import { useState } from "react";
import { lessonKindLabels, quizScore, type Lesson } from "@/lib/course-validation";
import { embedVideoUrl, sanitizeSlideHtml } from "@/lib/portal-validation";
function Quiz({ lesson }: { lesson: Lesson }) {
  const [answers, setAnswers] = useState<(number | undefined)[]>([]);
  const [checked, setChecked] = useState(false);
  const complete = lesson.quiz.every((_, i) => answers[i] !== undefined);
  return (
    <form
      className="lf-lesson-media lf-quiz"
      onSubmit={(e) => {
        e.preventDefault();
        setChecked(true);
      }}
    >
      {lesson.quiz.map((q, qi) => (
        <fieldset key={qi} className="mb-3">
          <legend className="h6">
            {qi + 1}. {q.question}
          </legend>
          {q.options.map((option, oi) => {
            const id = `q-${lesson.id}-${qi}-${oi}`;
            const right = checked && oi === q.answer;
            const wrong = checked && answers[qi] === oi && oi !== q.answer;
            return (
              <div className="form-check" key={oi}>
                <input
                  className="form-check-input"
                  type="radio"
                  id={id}
                  name={`q-${lesson.id}-${qi}`}
                  checked={answers[qi] === oi}
                  onChange={() => {
                    setChecked(false);
                    setAnswers((a) => {
                      const next = [...a];
                      next[qi] = oi;
                      return next;
                    });
                  }}
                />
                <label className="form-check-label" htmlFor={id}>
                  {option}
                  {right && <strong className="text-success"> · correta</strong>}
                  {wrong && <strong className="text-danger"> · sua resposta</strong>}
                </label>
              </div>
            );
          })}
        </fieldset>
      ))}
      <button type="submit" className="btn btn-outline-dark" disabled={!complete}>
        Conferir respostas
      </button>
      {checked && (
        <p role="status" className="fw-semibold mt-3 mb-0">
          Você acertou {quizScore(lesson.quiz, answers)}% das questões.
        </p>
      )}
    </form>
  );
}

const Pending = () => (
  <p className="lf-resource-pending lf-lesson-media mb-0">
    Recurso ainda não publicado <small>· Indisponível</small>
  </p>
);
const TextBody = ({ html }: { html: string }) => (
  <div
    className="lf-lesson-media lf-lesson-text"
    dangerouslySetInnerHTML={{ __html: sanitizeSlideHtml(html) }}
  />
);

export function LessonMedia({ lesson }: { lesson: Lesson }) {
  if (lesson.kind === "quiz") return lesson.quiz.length ? <Quiz lesson={lesson} /> : <Pending />;
  if (lesson.kind === "text" || !lesson.media_url)
    return lesson.body.trim() ? <TextBody html={lesson.body} /> : <Pending />;
  if (lesson.kind === "video") {
    const embed = embedVideoUrl(lesson.media_url);
    if (!embed) return <Pending />;
    return embed.kind === "iframe" ? (
      <div className="lf-lesson-media ratio ratio-16x9">
        <iframe
          src={embed.src}
          title={lesson.title}
          loading="lazy"
          allow="fullscreen; picture-in-picture"
          allowFullScreen
        />
      </div>
    ) : (
      <video
        className="lf-lesson-media w-100"
        controls
        preload="none"
        src={embed.src}
        aria-label={lesson.title}
      />
    );
  }
  if (lesson.kind === "podcast")
    return (
      <audio
        className="lf-lesson-media w-100"
        controls
        preload="none"
        src={lesson.media_url}
        aria-label={lesson.title}
      />
    );
  if (lesson.kind === "infographic" && /\.(png|jpe?g|webp|gif)(\?|$)/i.test(lesson.media_url))
    return (
      <img
        className="lf-lesson-media img-fluid"
        src={lesson.media_url}
        alt={lesson.description || lesson.title}
        loading="lazy"
      />
    );
  return (
    <p className="lf-lesson-media mb-0">
      <a
        className="btn btn-outline-dark"
        href={lesson.media_url}
        target="_blank"
        rel="noopener noreferrer"
      >
        Abrir {lessonKindLabels[lesson.kind].toLowerCase()}
      </a>
    </p>
  );
}
