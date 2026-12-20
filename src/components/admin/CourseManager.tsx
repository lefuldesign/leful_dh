import { lessonMinutes } from "../portal2/academy/catalog";
import { useState, type FormEvent, type ReactNode } from "react";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Link } from "@tanstack/react-router";
import { MediaField } from "./MediaField";
import {
  adminCoursesOptions,
  deleteCourse,
  deleteLesson,
  deleteUnit,
  saveCourse,
  saveLesson,
  saveUnit,
} from "@/lib/course.functions";
import {
  lessonKindLabels,
  lessonKinds,
  slugify,
  type Course,
  type CourseInput,
  type LessonInput,
  type LessonKind,
  type UnitInput,
} from "@/lib/course-validation";

type Form =
  | { type: "course"; value: CourseInput }
  | { type: "unit"; value: UnitInput }
  | { type: "lesson"; value: LessonInput };

const toLines = (text: string) =>
  text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
const nextPosition = (items: { position: number }[]) =>
  Math.max(0, ...items.map((i) => i.position)) + 10;
const mediaAccept: Partial<Record<LessonKind, string>> = {
  video: "video/*",
  podcast: "audio/*",
  ebook: ".epub,.pdf",
  infographic: "image/*,.pdf",
};

function Field({
  label,
  children,
  wide = false,
}: {
  label: string;
  children: (id: string) => ReactNode;
  wide?: boolean;
}) {
  const id = `cf-${slugify(label)}`;
  return (
    <div className={wide ? "col-12" : "col-12 col-lg-6"}>
      <label htmlFor={id} className="form-label fw-semibold">
        {label}
      </label>
      {children(id)}
    </div>
  );
}

export default function CourseManager() {
  const { data: courses } = useSuspenseQuery(adminCoursesOptions);
  const qc = useQueryClient();
  const fns = {
    saveCourse: useServerFn(saveCourse),
    saveUnit: useServerFn(saveUnit),
    saveLesson: useServerFn(saveLesson),
    deleteCourse: useServerFn(deleteCourse),
    deleteUnit: useServerFn(deleteUnit),
    deleteLesson: useServerFn(deleteLesson),
  };
  const [selected, setSelected] = useState(courses[0]?.id ?? "");
  const [form, setForm] = useState<Form | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [confirm, setConfirm] = useState<{ label: string; run: () => Promise<unknown> } | null>(
    null,
  );
  const course: Course | undefined = courses.find((c) => c.id === selected) ?? courses[0];

  async function run(fn: () => Promise<unknown>, ok: string): Promise<boolean> {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await fn();
      await Promise.all([
        qc.invalidateQueries({ queryKey: adminCoursesOptions.queryKey }),
        qc.invalidateQueries({ queryKey: ["public-courses"] }),
      ]);
      setNotice(ok);
      return true;
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message.startsWith("[")
            ? "Confira os campos: há um valor inválido ou em branco."
            : e.message
          : "Não foi possível salvar.",
      );
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!form) return;
    let ok = false;
    if (form.type === "course") {
      let id = form.value.id;
      ok = await run(async () => {
        const row = await fns.saveCourse({ data: form.value });
        id = row.id;
      }, "Curso salvo.");
      if (ok && id) setSelected(id);
    } else if (form.type === "unit")
      ok = await run(() => fns.saveUnit({ data: form.value }), "Unidade salva.");
    else ok = await run(() => fns.saveLesson({ data: form.value }), "Aula salva.");
    if (ok) setForm(null);
  }

  const newCourse = (): Form => ({
    type: "course",
    value: {
      slug: "",
      title: "",
      subtitle: "",
      description: "",
      cover_url: "",
      hours: 0,
      authors: "",
      institution: "",
      accessibility: [],
      published: false,
      position: nextPosition(courses),
    },
  });
  const newUnit = (c: Course): Form => ({
    type: "unit",
    value: {
      course_id: c.id,
      slug: "",
      title: "",
      subtitle: "",
      description: "",
      duration: "",
      lesson_count: 0,
      topics: [],
      objectives: [],
      activities: [],
      position: nextPosition(c.units),
    },
  });
  const newLesson = (unitId: string, lessons: { position: number }[]): Form => ({
    type: "lesson",
    value: {
      unit_id: unitId,
      kind: "video",
      title: "",
      description: "",
      duration: "",
      media_url: "",
      body: "",
      quiz: [],
      position: nextPosition(lessons),
    },
  });
  const strip = <T extends object>(item: T): T => {
    const copy = { ...item } as Record<string, unknown>;
    delete copy["units"];
    delete copy["lessons"];
    return copy as T;
  };

  async function swap<T extends { position: number }>(
    a: T,
    b: T,
    save: (item: T) => Promise<unknown>,
  ) {
    const pa = a.position,
      pb = b.position === a.position ? a.position + 1 : b.position;
    await run(async () => {
      await save({ ...a, position: pb });
      await save({ ...b, position: pa });
    }, "Ordem atualizada.");
  }

  return (
    <main className="lf-cms-main container-fluid px-lg-5 py-5">
      <header className="mb-4">
        <span className="lf-badge lf-badge-blue mb-3">Academy</span>
        <h1 className="display-6 fw-bold mt-3">Cursos, unidades e aulas</h1>
        <p className="lead">
          Crie cursos, organize as unidades e inclua em cada aula vídeo, áudio, e-book, arquivo,
          texto ou quiz. Cursos publicados aparecem na Academy e ficam disponíveis para matrícula.
        </p>
      </header>
      {notice && (
        <p className="alert alert-success" role="status">
          {notice}
        </p>
      )}
      {error && (
        <p className="alert alert-danger" role="alert">
          {error}
        </p>
      )}

      {confirm && (
        <section className="alert alert-danger" aria-label="Confirmar exclusão">
          <p className="fw-semibold">Excluir {confirm.label}? Esta ação não pode ser desfeita.</p>
          <div className="d-flex gap-2">
            <button
              className="btn btn-danger"
              disabled={busy}
              onClick={() => void run(confirm.run, "Excluído.").then(() => setConfirm(null))}
            >
              Confirmar exclusão
            </button>
            <button
              className="btn btn-outline-dark"
              disabled={busy}
              onClick={() => setConfirm(null)}
            >
              Cancelar
            </button>
          </div>
        </section>
      )}

      {form ? (
        <section className="card lf-admin-card mb-5" aria-labelledby="course-editor-title">
          <form className="card-body p-4" onSubmit={(e) => void submit(e)}>
            <h2 id="course-editor-title" className="h4 fw-bold">
              {form.value.id ? "Editar" : "Novo"} ·{" "}
              {form.type === "course" ? "Curso" : form.type === "unit" ? "Unidade" : "Aula"}
            </h2>
            <fieldset disabled={busy}>
              <div className="row g-3 mt-1">
                {form.type === "course" && (
                  <CourseFields
                    value={form.value}
                    set={(value) => setForm({ type: "course", value })}
                  />
                )}
                {form.type === "unit" && (
                  <UnitFields
                    value={form.value}
                    set={(value) => setForm({ type: "unit", value })}
                  />
                )}
                {form.type === "lesson" && (
                  <LessonFields
                    value={form.value}
                    set={(value) => setForm({ type: "lesson", value })}
                  />
                )}
              </div>
              <div className="d-flex gap-2 mt-4">
                <button className="btn btn-primary" type="submit">
                  {busy ? "Salvando…" : "Salvar"}
                </button>
                <button
                  className="btn btn-outline-secondary"
                  type="button"
                  onClick={() => setForm(null)}
                >
                  Cancelar edição
                </button>
              </div>
            </fieldset>
          </form>
        </section>
      ) : (
        <>
          <div className="d-flex flex-wrap align-items-end gap-3 mb-4">
            <div>
              <label htmlFor="course-select" className="form-label fw-semibold">
                Curso
              </label>
              <select
                id="course-select"
                className="form-select"
                value={course?.id ?? ""}
                onChange={(e) => setSelected(e.target.value)}
              >
                {courses.length === 0 && <option value="">Nenhum curso</option>}
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                    {c.published ? "" : " (rascunho)"}
                  </option>
                ))}
              </select>
            </div>
            <button className="btn btn-outline-primary" onClick={() => setForm(newCourse())}>
              Novo curso
            </button>
          </div>

          {course && (
            <section aria-label={`Curso ${course.title}`}>
              <div className="alert alert-light border">
                <h3 className="h5">Conferência de materiais</h3>
                <p>
                  {course.published ? "Programa publicado" : "Programa em rascunho"} ·{" "}
                  {course.hours} h cadastradas ·{" "}
                  {lessonMinutes(course) ?? "total pendente de conferência"} min nas aulas.
                </p>
                <p>
                  Publicar o programa não abre inscrições nem habilita certificados. Valide os
                  recursos antes de anunciar disponibilidade.
                </p>
                {course.units.map((u) => (
                  <p key={u.id}>
                    {u.title} ·{" "}
                    {
                      u.lessons.filter((l) =>
                        l.kind === "quiz" ? !l.quiz.length : !l.media_url && !l.body.trim(),
                      ).length
                    }{" "}
                    de {u.lessons.length} aulas sem material cadastrado.
                  </p>
                ))}
              </div>
              <div className="d-flex flex-wrap justify-content-between align-items-start gap-3 border-top border-dark pt-3 mb-4">
                <div>
                  <h2 className="h3 fw-bold mb-1">{course.title}</h2>
                  <span className={`badge ${course.published ? "bg-success" : "bg-secondary"}`}>
                    {course.published ? "Publicado" : "Rascunho"}
                  </span>
                  <span className="small text-muted ms-2">
                    {course.units.length} unidade(s) · /academy/cursos/{course.slug}
                  </span>
                </div>
                <div className="d-flex flex-wrap gap-2">
                  {course.published && (
                    <Link
                      to="/academy/cursos/$curso"
                      params={{ curso: course.slug }}
                      className="btn btn-sm btn-outline-secondary"
                    >
                      Ver página pública
                    </Link>
                  )}
                  <button
                    className="btn btn-sm btn-outline-primary"
                    onClick={() => setForm({ type: "course", value: strip(course) })}
                  >
                    Editar curso
                  </button>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() =>
                      setConfirm({
                        label: `o curso ${course.title} com todas as unidades e aulas`,
                        run: () => fns.deleteCourse({ data: { id: course.id } }),
                      })
                    }
                  >
                    Excluir curso
                  </button>
                </div>
              </div>

              {course.units.map((unit, ui) => (
                <article
                  key={unit.id}
                  className="mb-4 ps-3 border-start border-3"
                  style={{ borderColor: "#EB5F2C" }}
                >
                  <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                    <h3 className="h5 fw-bold mb-0">
                      Unidade {ui + 1}: {unit.title}
                    </h3>
                    <div className="d-flex flex-wrap gap-1">
                      <button
                        className="btn btn-sm btn-outline-secondary"
                        disabled={busy || ui === 0}
                        aria-label={`Subir unidade ${unit.title}`}
                        onClick={() =>
                          void swap(strip(unit), strip(course.units[ui - 1]!), (u) =>
                            fns.saveUnit({ data: u }),
                          )
                        }
                      >
                        ↑
                      </button>
                      <button
                        className="btn btn-sm btn-outline-secondary"
                        disabled={busy || ui === course.units.length - 1}
                        aria-label={`Descer unidade ${unit.title}`}
                        onClick={() =>
                          void swap(strip(unit), strip(course.units[ui + 1]!), (u) =>
                            fns.saveUnit({ data: u }),
                          )
                        }
                      >
                        ↓
                      </button>
                      <button
                        className="btn btn-sm btn-outline-primary"
                        aria-label={`Editar unidade ${unit.title}`}
                        onClick={() => setForm({ type: "unit", value: strip(unit) })}
                      >
                        Editar
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        aria-label={`Excluir unidade ${unit.title}`}
                        onClick={() =>
                          setConfirm({
                            label: `a unidade ${unit.title} e suas aulas`,
                            run: () => fns.deleteUnit({ data: { id: unit.id } }),
                          })
                        }
                      >
                        Excluir
                      </button>
                    </div>
                  </div>
                  <ul className="list-group mb-2">
                    {unit.lessons.length === 0 && (
                      <li className="list-group-item text-muted">Nenhuma aula nesta unidade.</li>
                    )}
                    {unit.lessons.map((lesson, li) => {
                      const filled =
                        lesson.kind === "quiz"
                          ? lesson.quiz.length > 0
                          : Boolean(lesson.media_url || lesson.body.trim());
                      return (
                        <li
                          key={lesson.id}
                          className="list-group-item d-flex flex-wrap justify-content-between align-items-center gap-2"
                        >
                          <span>
                            <span className="badge bg-dark me-2">
                              {lessonKindLabels[lesson.kind]}
                            </span>
                            {lesson.title}{" "}
                            <small className={filled ? "text-success" : "text-muted"}>
                              · {filled ? "com material" : "sem material"}
                            </small>
                          </span>
                          <span className="d-flex flex-wrap gap-1">
                            <button
                              className="btn btn-sm btn-outline-secondary"
                              disabled={busy || li === 0}
                              aria-label={`Subir aula ${lesson.title}`}
                              onClick={() =>
                                void swap(lesson, unit.lessons[li - 1]!, (l) =>
                                  fns.saveLesson({ data: l }),
                                )
                              }
                            >
                              ↑
                            </button>
                            <button
                              className="btn btn-sm btn-outline-secondary"
                              disabled={busy || li === unit.lessons.length - 1}
                              aria-label={`Descer aula ${lesson.title}`}
                              onClick={() =>
                                void swap(lesson, unit.lessons[li + 1]!, (l) =>
                                  fns.saveLesson({ data: l }),
                                )
                              }
                            >
                              ↓
                            </button>
                            <button
                              className="btn btn-sm btn-outline-primary"
                              aria-label={`Editar aula ${lesson.title}`}
                              onClick={() => setForm({ type: "lesson", value: lesson })}
                            >
                              Editar
                            </button>
                            <button
                              className="btn btn-sm btn-outline-danger"
                              aria-label={`Excluir aula ${lesson.title}`}
                              onClick={() =>
                                setConfirm({
                                  label: `a aula ${lesson.title}`,
                                  run: () => fns.deleteLesson({ data: { id: lesson.id } }),
                                })
                              }
                            >
                              Excluir
                            </button>
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                  <button
                    className="btn btn-sm btn-outline-dark"
                    onClick={() => setForm(newLesson(unit.id, unit.lessons))}
                  >
                    Adicionar aula em {unit.title}
                  </button>
                </article>
              ))}
              <button className="btn btn-outline-primary" onClick={() => setForm(newUnit(course))}>
                Adicionar unidade
              </button>
            </section>
          )}
        </>
      )}
    </main>
  );
}

function TitleSlug<T extends { title: string; slug: string; id?: string | undefined }>({
  value,
  set,
  label,
}: {
  value: T;
  set: (v: T) => void;
  label: string;
}) {
  return (
    <>
      <Field label={label}>
        {(id) => (
          <input
            id={id}
            className="form-control"
            required
            value={value.title}
            onChange={(e) =>
              set({
                ...value,
                title: e.target.value,
                slug: value.id ? value.slug : slugify(e.target.value),
              })
            }
          />
        )}
      </Field>
      <Field label="Endereço (letras minúsculas e hifens)">
        {(id) => (
          <input
            id={id}
            className="form-control"
            required
            readOnly={Boolean(value.id)}
            pattern="[a-z0-9]+(-[a-z0-9]+)*"
            value={value.slug}
            onChange={(e) => set({ ...value, slug: e.target.value })}
          />
        )}
      </Field>
    </>
  );
}
function LinesField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string[];
  onChange: (v: string[]) => void;
}) {
  const [text, setText] = useState(value.join("\n"));
  return (
    <Field label={label} wide>
      {(id) => (
        <>
          <textarea
            id={id}
            className="form-control"
            rows={4}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              onChange(toLines(e.target.value));
            }}
          />
          <small className="text-muted">Um item por linha.</small>
        </>
      )}
    </Field>
  );
}

function CourseFields({ value, set }: { value: CourseInput; set: (v: CourseInput) => void }) {
  return (
    <>
      <TitleSlug value={value} set={set} label="Título do curso" />
      <Field label="Subtítulo">
        {(id) => (
          <input
            id={id}
            className="form-control"
            value={value.subtitle}
            onChange={(e) => set({ ...value, subtitle: e.target.value })}
          />
        )}
      </Field>
      <Field label="Carga horária (horas)">
        {(id) => (
          <input
            id={id}
            className="form-control"
            type="number"
            min={0}
            max={2000}
            value={value.hours}
            onChange={(e) => set({ ...value, hours: Number(e.target.value) })}
          />
        )}
      </Field>
      <Field label="Descrição" wide>
        {(id) => (
          <textarea
            id={id}
            className="form-control"
            rows={4}
            value={value.description}
            onChange={(e) => set({ ...value, description: e.target.value })}
          />
        )}
      </Field>
      <Field label="Autores">
        {(id) => (
          <input
            id={id}
            className="form-control"
            value={value.authors}
            onChange={(e) => set({ ...value, authors: e.target.value })}
          />
        )}
      </Field>
      <Field label="Instituição">
        {(id) => (
          <input
            id={id}
            className="form-control"
            value={value.institution}
            onChange={(e) => set({ ...value, institution: e.target.value })}
          />
        )}
      </Field>
      <div className="col-12">
        <MediaField
          label="Capa do curso"
          accept="image/*"
          value={value.cover_url}
          onChange={(cover_url) => set({ ...value, cover_url })}
        />
      </div>
      <LinesField
        label="Recursos de acessibilidade"
        value={value.accessibility}
        onChange={(accessibility) => set({ ...value, accessibility })}
      />
      <div className="col-12">
        <div className="form-check">
          <input
            id="course-published"
            type="checkbox"
            className="form-check-input"
            checked={value.published}
            onChange={(e) => set({ ...value, published: e.target.checked })}
          />
          <label htmlFor="course-published" className="form-check-label">
            Publicado na Academy e aberto para matrícula
          </label>
        </div>
      </div>
    </>
  );
}

function UnitFields({ value, set }: { value: UnitInput; set: (v: UnitInput) => void }) {
  const act = (i: number, patch: Partial<UnitInput["activities"][number]>) =>
    set({
      ...value,
      activities: value.activities.map((a, k) => (k === i ? { ...a, ...patch } : a)),
    });
  return (
    <>
      <TitleSlug value={value} set={set} label="Título da unidade" />
      <Field label="Subtítulo">
        {(id) => (
          <input
            id={id}
            className="form-control"
            value={value.subtitle}
            onChange={(e) => set({ ...value, subtitle: e.target.value })}
          />
        )}
      </Field>
      <Field label="Duração (ex.: 8 horas)">
        {(id) => (
          <input
            id={id}
            className="form-control"
            value={value.duration}
            onChange={(e) => set({ ...value, duration: e.target.value })}
          />
        )}
      </Field>
      <Field label="Descrição" wide>
        {(id) => (
          <textarea
            id={id}
            className="form-control"
            rows={3}
            value={value.description}
            onChange={(e) => set({ ...value, description: e.target.value })}
          />
        )}
      </Field>
      <Field label="Número de aulas anunciado (0 usa a contagem real)">
        {(id) => (
          <input
            id={id}
            className="form-control"
            type="number"
            min={0}
            max={500}
            value={value.lesson_count}
            onChange={(e) => set({ ...value, lesson_count: Number(e.target.value) })}
          />
        )}
      </Field>
      <LinesField
        label="Tópicos"
        value={value.topics}
        onChange={(topics) => set({ ...value, topics })}
      />
      <LinesField
        label="Objetivos de aprendizagem"
        value={value.objectives}
        onChange={(objectives) => set({ ...value, objectives })}
      />
      <div className="col-12">
        <h3 className="h6 fw-bold border-top pt-3">Atividades avaliativas</h3>
        {value.activities.map((a, i) => (
          <div className="row g-2 mb-3" key={i}>
            <div className="col-lg-4">
              <input
                className="form-control"
                aria-label={`Título da atividade ${i + 1}`}
                placeholder="Título"
                required
                value={a.title}
                onChange={(e) => act(i, { title: e.target.value })}
              />
            </div>
            <div className="col-lg-2">
              <input
                className="form-control"
                aria-label={`Tipo da atividade ${i + 1}`}
                placeholder="Tipo"
                value={a.type}
                onChange={(e) => act(i, { type: e.target.value })}
              />
            </div>
            <div className="col-lg-2">
              <input
                className="form-control"
                type="number"
                min={0}
                aria-label={`Pontos da atividade ${i + 1}`}
                placeholder="Pontos"
                value={a.points}
                onChange={(e) => act(i, { points: Number(e.target.value) })}
              />
            </div>
            <div className="col-lg-2">
              <input
                className="form-control"
                aria-label={`Prazo da atividade ${i + 1}`}
                placeholder="Prazo"
                value={a.deadline}
                onChange={(e) => act(i, { deadline: e.target.value })}
              />
            </div>
            <div className="col-lg-2">
              <button
                type="button"
                className="btn btn-outline-danger w-100"
                onClick={() =>
                  set({ ...value, activities: value.activities.filter((_, k) => k !== i) })
                }
              >
                Remover
              </button>
            </div>
            <div className="col-12">
              <input
                className="form-control"
                aria-label={`Descrição da atividade ${i + 1}`}
                placeholder="Descrição"
                value={a.description}
                onChange={(e) => act(i, { description: e.target.value })}
              />
            </div>
          </div>
        ))}
        <button
          type="button"
          className="btn btn-sm btn-outline-dark"
          onClick={() =>
            set({
              ...value,
              activities: [
                ...value.activities,
                { title: "", description: "", type: "", points: 0, deadline: "" },
              ],
            })
          }
        >
          Adicionar atividade
        </button>
      </div>
    </>
  );
}

function LessonFields({ value, set }: { value: LessonInput; set: (v: LessonInput) => void }) {
  const q = (i: number, patch: Partial<LessonInput["quiz"][number]>) =>
    set({ ...value, quiz: value.quiz.map((item, k) => (k === i ? { ...item, ...patch } : item)) });
  const usesMedia = !["text", "quiz", "forum"].includes(value.kind);
  return (
    <>
      <Field label="Tipo de aula">
        {(id) => (
          <select
            id={id}
            className="form-select"
            value={value.kind}
            onChange={(e) => set({ ...value, kind: e.target.value as LessonKind })}
          >
            {lessonKinds.map((k) => (
              <option key={k} value={k}>
                {lessonKindLabels[k]}
              </option>
            ))}
          </select>
        )}
      </Field>
      <Field label="Título da aula">
        {(id) => (
          <input
            id={id}
            className="form-control"
            required
            value={value.title}
            onChange={(e) => set({ ...value, title: e.target.value })}
          />
        )}
      </Field>
      <Field label="Descrição">
        {(id) => (
          <input
            id={id}
            className="form-control"
            value={value.description}
            onChange={(e) => set({ ...value, description: e.target.value })}
          />
        )}
      </Field>
      <Field label="Duração (ex.: 45 min)">
        {(id) => (
          <input
            id={id}
            className="form-control"
            value={value.duration}
            onChange={(e) => set({ ...value, duration: e.target.value })}
          />
        )}
      </Field>
      {usesMedia && (
        <div className="col-12">
          <MediaField
            label={value.kind === "video" ? "Vídeo (YouTube, Vimeo ou arquivo)" : "Arquivo da aula"}
            {...(mediaAccept[value.kind] ? { accept: mediaAccept[value.kind]! } : {})}
            value={value.media_url}
            onChange={(media_url) => set({ ...value, media_url })}
          />
        </div>
      )}
      {value.kind !== "quiz" && (
        <Field
          label={
            value.kind === "text" ? "Texto da aula" : "Texto de apoio ou transcrição (opcional)"
          }
          wide
        >
          {(id) => (
            <>
              <textarea
                id={id}
                className="form-control"
                rows={value.kind === "text" ? 10 : 4}
                value={value.body}
                onChange={(e) => set({ ...value, body: e.target.value })}
              />
              <small className="text-muted">
                Aceita formatação simples em HTML, como &lt;p&gt;, &lt;b&gt;, &lt;ul&gt; e
                &lt;a&gt;.
              </small>
            </>
          )}
        </Field>
      )}
      {value.kind === "quiz" && (
        <div className="col-12">
          <h3 className="h6 fw-bold border-top pt-3">Questões</h3>
          {value.quiz.map((item, i) => (
            <fieldset className="mb-4" key={i}>
              <legend className="h6">Questão {i + 1}</legend>
              <input
                className="form-control mb-2"
                aria-label={`Enunciado da questão ${i + 1}`}
                placeholder="Enunciado"
                required
                value={item.question}
                onChange={(e) => q(i, { question: e.target.value })}
              />
              {item.options.map((option, oi) => (
                <div className="input-group mb-1" key={oi}>
                  <span className="input-group-text">
                    <input
                      type="radio"
                      className="form-check-input mt-0"
                      name={`answer-${i}`}
                      checked={item.answer === oi}
                      aria-label={`Alternativa ${oi + 1} é a correta na questão ${i + 1}`}
                      onChange={() => q(i, { answer: oi })}
                    />
                  </span>
                  <input
                    className="form-control"
                    aria-label={`Alternativa ${oi + 1} da questão ${i + 1}`}
                    placeholder={`Alternativa ${oi + 1}`}
                    required
                    value={option}
                    onChange={(e) =>
                      q(i, { options: item.options.map((o, k) => (k === oi ? e.target.value : o)) })
                    }
                  />
                  <button
                    type="button"
                    className="btn btn-outline-danger"
                    disabled={item.options.length <= 2}
                    aria-label={`Remover alternativa ${oi + 1} da questão ${i + 1}`}
                    onClick={() =>
                      q(i, {
                        options: item.options.filter((_, k) => k !== oi),
                        answer:
                          item.answer === oi ? 0 : item.answer > oi ? item.answer - 1 : item.answer,
                      })
                    }
                  >
                    ×
                  </button>
                </div>
              ))}
              <div className="d-flex gap-2 mt-2">
                <button
                  type="button"
                  className="btn btn-sm btn-outline-dark"
                  disabled={item.options.length >= 6}
                  onClick={() => q(i, { options: [...item.options, ""] })}
                >
                  Adicionar alternativa
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => set({ ...value, quiz: value.quiz.filter((_, k) => k !== i) })}
                >
                  Remover questão
                </button>
              </div>
              <small className="text-muted">Marque o círculo da alternativa correta.</small>
            </fieldset>
          ))}
          <button
            type="button"
            className="btn btn-sm btn-outline-dark"
            onClick={() =>
              set({
                ...value,
                quiz: [...value.quiz, { question: "", options: ["", ""], answer: 0 }],
              })
            }
          >
            Adicionar questão
          </button>
        </div>
      )}
    </>
  );
}
