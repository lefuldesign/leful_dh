import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { courseInfo, courseUnits } from "@/lib/course-janelas";
import { enrollCourse, markUnitDone, myAccountOptions } from "@/lib/portal.functions";

export const Route = createFileRoute("/_authenticated/minha-conta")({
  loader: ({ context }) => context.queryClient.ensureQueryData(myAccountOptions),
  head: () => ({ meta: [
    { title: "Minha conta | LeFul" },
    { name: "description", content: "Sua conta LeFul: cursos, progresso, projetos contratados e dados pessoais." },
    { property: "og:title", content: "Minha conta | LeFul" },
    { property: "og:description", content: "Sua conta LeFul: cursos, progresso e projetos." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: AccountPage,
});

function AccountPage() {
  const { user } = useAuth();
  const { data } = useSuspenseQuery(myAccountOptions);
  const qc = useQueryClient();
  const enroll = useServerFn(enrollCourse);
  const saveProgress = useServerFn(markUnitDone);
  const [error, setError] = useState("");
  const isAdmin = data.roles.includes("admin");
  const isClient = data.roles.includes("client");
  const enrollment = data.enrollments.find((e) => e.course_slug === "janelas-para-o-futuro");
  const doneUnits = enrollment?.progress ?? [];
  const pct = Math.round((doneUnits.length / courseUnits.length) * 100);
  const nextUnit = courseUnits.find((u) => !doneUnits.includes(u.slug));
  const name = String(user?.user_metadata?.["full_name"] ?? "") || user?.email;

  async function act(fn: () => Promise<unknown>) {
    setError("");
    try { await fn(); await qc.invalidateQueries({ queryKey: myAccountOptions.queryKey }); }
    catch (e) { setError(e instanceof Error ? e.message : "Erro inesperado."); }
  }

  return (
    <main>
      <section className="lf-portal-hero">
        <div className="container">
          <span className="lf-kicker">{isAdmin ? "Administração" : isClient ? "Área do cliente" : "Área do aluno"}</span>
          <h1 className="display-6 mt-2">Olá, {name}</h1>
          <p className="lead mb-0">{user?.email}</p>
        </div>
      </section>
      <div className="container py-5">
        <div className="row g-3 mb-5">
          {isAdmin && <div className="col-md-4"><Link to="/admin" className="lf-portal-tile"><span className="lf-kicker">Gestão</span><h2 className="h5 mt-1">Painel administrativo</h2><p className="mb-0 small">Conteúdos, clientes e apresentação.</p></Link></div>}
          {isClient && <div className="col-md-4"><Link to="/cliente" className="lf-portal-tile"><span className="lf-kicker">Projetos</span><h2 className="h5 mt-1">Quadro de tarefas</h2><p className="mb-0 small">{data.projects.length} projeto(s) · {data.tasks.filter((t) => t.status !== "done").length} tarefa(s) em aberto.</p></Link></div>}
          <div className="col-md-4"><Link to="/perfil" className="lf-portal-tile"><span className="lf-kicker">Conta</span><h2 className="h5 mt-1">Dados pessoais</h2><p className="mb-0 small">Nome e foto do perfil.</p></Link></div>
          <div className="col-md-4"><Link to="/academy" className="lf-portal-tile"><span className="lf-kicker">Explorar</span><h2 className="h5 mt-1">LeFul Academy</h2><p className="mb-0 small">Publicações, livros e cursos.</p></Link></div>
        </div>

        <section aria-labelledby="cursos-title">
          <h2 id="cursos-title" className="h3 mb-3">Meus cursos</h2>
          {enrollment ? (
            <article className="p-4" style={{ background: "#fff4ee" }}>
              <div className="d-flex flex-wrap justify-content-between gap-2">
                <div><span className="lf-kicker">{courseInfo.totalHours} horas</span><h3 className="h4 mt-1">{courseInfo.title}</h3><p className="mb-1">Matriculado em {new Date(enrollment.created_at).toLocaleDateString("pt-BR")}</p></div>
                <p className="mb-0"><strong>{pct}%</strong> · {doneUnits.length} de {courseUnits.length} unidades</p>
              </div>
              <div className="lf-progress my-3" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Progresso do curso"><span style={{ width: `${pct}%` }} /></div>
              <ol className="list-unstyled mb-3">
                {courseUnits.map((u, i) => {
                  const checked = doneUnits.includes(u.slug);
                  return (
                    <li key={u.slug} className="d-flex align-items-center gap-2 py-1">
                      <input type="checkbox" className="form-check-input mt-0" id={`u-${u.slug}`} checked={checked}
                        onChange={() => void act(() => saveProgress({ data: { enrollmentId: enrollment.id, units: checked ? doneUnits.filter((s) => s !== u.slug) : [...doneUnits, u.slug] } }))} />
                      <label htmlFor={`u-${u.slug}`} className="mb-0">Unidade {i + 1}: </label>
                      <Link to="/academy/janelas-para-o-futuro/$slug" params={{ slug: u.slug }}>{u.title}</Link>
                    </li>
                  );
                })}
              </ol>
              {nextUnit ? <Link to="/academy/janelas-para-o-futuro/$slug" params={{ slug: nextUnit.slug }} className="btn lf-btn-orange">Continuar: {nextUnit.title}</Link> : <p className="fw-semibold mb-0">Percurso concluído. Parabéns!</p>}
            </article>
          ) : (
            <article className="p-4" style={{ background: "#eef6fb" }}>
              <h3 className="h4">{courseInfo.title}</h3>
              <p>{courseInfo.subtitle}. Matricule-se gratuitamente para acompanhar seu progresso unidade por unidade.</p>
              <button type="button" className="btn lf-btn-orange" onClick={() => void act(() => enroll({ data: { slug: "janelas-para-o-futuro" } }))}>Matricular-me no curso</button>
            </article>
          )}
          {error && <p role="alert" className="text-danger mt-2">{error}</p>}
        </section>
      </div>
    </main>
  );
}
