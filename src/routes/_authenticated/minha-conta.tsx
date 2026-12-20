import { AccountLinks, WorkspaceHeading } from "@/components/portal/Workspace";
import { ContentError } from "@/components/admin/ContentError";
import { WorkspacePending } from "@/components/portal/Workspace";
import css from "@/components/portal/workspace.css?url";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { publicCoursesOptions } from "@/lib/course.functions";
import { enrollCourse, markUnitDone, myAccountOptions } from "@/lib/portal.functions";

export const Route = createFileRoute("/_authenticated/minha-conta")({
  errorComponent: ContentError,
  pendingComponent: WorkspacePending,
  loader: ({ context }) =>
    Promise.all([
      context.queryClient.ensureQueryData(myAccountOptions),
      context.queryClient.ensureQueryData(publicCoursesOptions),
    ]),
  head: () => ({
    links: [{ rel: "stylesheet", href: css }],
    meta: [
      { title: "Minha conta | LeFul" },
      {
        name: "description",
        content: "Sua conta LeFul: cursos, progresso, projetos contratados e dados pessoais.",
      },
      { property: "og:title", content: "Minha conta | LeFul" },
      { property: "og:description", content: "Sua conta LeFul: cursos, progresso e projetos." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AccountPage,
});

function AccountPage() {
  const { user } = useAuth();
  const { data } = useSuspenseQuery(myAccountOptions);
  const { data: courses } = useSuspenseQuery(publicCoursesOptions);
  const qc = useQueryClient();
  const enroll = useServerFn(enrollCourse);
  const saveProgress = useServerFn(markUnitDone);
  const [error, setError] = useState("");
  const name = String(user?.user_metadata?.["full_name"] ?? "");

  async function act(fn: () => Promise<unknown>) {
    setError("");
    try {
      await fn();
      await qc.invalidateQueries({ queryKey: myAccountOptions.queryKey });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro inesperado.");
    }
  }

  return (
    <main className="p2 ws">
      <WorkspaceHeading account title="Minha conta">
        <p className="p-lead">{name ? <>Olá, {name}. </> : null}Escolha o que quer fazer agora.</p>
        <AccountLinks roles={data.roles} />
      </WorkspaceHeading>
      <div className="p-wrap p-section">
        <section aria-labelledby="cursos-title">
          <h2 tabIndex={-1} id="cursos-title" className="h3 mb-3">
            Aprendizagem e cursos
          </h2>
          <p>
            Abra uma unidade para estudar. Marque a caixa de conclusão apenas quando terminar.{" "}
            <Link to="/academy">Explorar a Academy</Link>
          </p>
          {courses.length === 0 && <p>Nenhum curso disponível no momento.</p>}
          {[...courses]
            .sort(
              (a, b) =>
                Number(data.enrollments.some((e) => e.course_slug === b.slug)) -
                Number(data.enrollments.some((e) => e.course_slug === a.slug)),
            )
            .map((course) => {
              const enrollment = data.enrollments.find((e) => e.course_slug === course.slug);
              if (!enrollment)
                return (
                  <article className="p-4 mb-4" style={{ background: "#eef6fb" }} key={course.id}>
                    <h3 className="h4">{course.title}</h3>
                    <p>
                      {course.subtitle || course.description} Confira os materiais disponíveis antes
                      da matrícula.
                    </p>
                    <Link
                      className="d-block mb-3"
                      to="/academy/cursos/$curso"
                      params={{ curso: course.slug }}
                    >
                      Ver programa de {course.title}
                    </Link>
                    <button
                      type="button"
                      className="btn lf-btn-orange"
                      onClick={() => void act(() => enroll({ data: { slug: course.slug } }))}
                    >
                      Matricular-me em {course.title}
                    </button>
                  </article>
                );
              const slugs = course.units.map((u) => u.slug);
              const doneUnits = enrollment.progress.filter((s) => slugs.includes(s));
              const pct = slugs.length ? Math.round((doneUnits.length / slugs.length) * 100) : 0;
              const nextUnit = course.units.find((u) => !doneUnits.includes(u.slug));
              return (
                <article className="p-4 mb-4" style={{ background: "#fff4ee" }} key={course.id}>
                  <div className="d-flex flex-wrap justify-content-between gap-2">
                    <div>
                      {course.hours > 0 && <span className="lf-kicker">{course.hours} horas</span>}
                      <h3 className="h4 mt-1">{course.title}</h3>
                      <p className="mb-1">
                        Matriculado em {new Date(enrollment.created_at).toLocaleDateString("pt-BR")}
                      </p>
                    </div>
                    <p className="mb-0">
                      <strong>{pct}%</strong> · {doneUnits.length} de {slugs.length} unidades
                    </p>
                  </div>
                  <div
                    className="lf-progress my-3"
                    role="progressbar"
                    aria-valuenow={pct}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`Progresso em ${course.title}`}
                  >
                    <span style={{ width: `${pct}%` }} />
                  </div>
                  <ol className="list-unstyled mb-3">
                    {course.units.map((u, i) => {
                      const checked = doneUnits.includes(u.slug);
                      return (
                        <li key={u.id} className="ws-unit">
                          <input
                            type="checkbox"
                            aria-label={`Unidade ${i + 1} concluída · ${u.title}`}
                            className="form-check-input mt-0"
                            id={`u-${u.id}`}
                            checked={checked}
                            onChange={() =>
                              void act(() =>
                                saveProgress({
                                  data: {
                                    enrollmentId: enrollment.id,
                                    units: checked
                                      ? doneUnits.filter((s) => s !== u.slug)
                                      : [...doneUnits, u.slug],
                                  },
                                }),
                              )
                            }
                          />
                          <label htmlFor={`u-${u.id}`} className="mb-0">
                            Unidade {i + 1}:{" "}
                          </label>
                          <Link
                            to="/academy/cursos/$curso/$unidade"
                            params={{ curso: course.slug, unidade: u.slug }}
                          >
                            {u.title}
                          </Link>
                        </li>
                      );
                    })}
                  </ol>
                  {nextUnit ? (
                    <Link
                      to="/academy/cursos/$curso/$unidade"
                      params={{ curso: course.slug, unidade: nextUnit.slug }}
                      className="btn lf-btn-orange"
                    >
                      Continuar: {nextUnit.title}
                    </Link>
                  ) : (
                    slugs.length > 0 && (
                      <p className="fw-semibold mb-0">
                        Todas as unidades foram marcadas como concluídas.
                      </p>
                    )
                  )}
                </article>
              );
            })}
          {error && (
            <p role="alert" className="text-danger mt-2">
              {error}
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
