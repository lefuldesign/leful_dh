import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { TaskBoard } from "@/components/portal/TaskBoard";
import { myAccountOptions } from "@/lib/portal.functions";

export const Route = createFileRoute("/_authenticated/cliente")({
  loader: ({ context }) => context.queryClient.ensureQueryData(myAccountOptions),
  head: () => ({ meta: [
    { title: "Área do cliente | LeFul" },
    { name: "description", content: "Acompanhe os projetos contratados com a LeFul: tarefas a fazer, fazendo e feitas." },
    { property: "og:title", content: "Área do cliente | LeFul" },
    { property: "og:description", content: "Acompanhe seus projetos com a LeFul." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: ClientPage,
});

function ClientPage() {
  const { data } = useSuspenseQuery(myAccountOptions);
  const open = data.tasks.filter((t) => t.status !== "done");
  const upcoming = [...open].filter((t) => t.due_date).sort((a, b) => String(a.due_date).localeCompare(String(b.due_date))).slice(0, 3);
  return (
    <main>
      <section className="lf-portal-hero">
        <div className="container">
          <span className="lf-kicker">Área do cliente</span>
          <h1 className="display-6 mt-2">Seus projetos com a LeFul</h1>
          <p className="lead mb-0">{data.projects.length} projeto(s) · {open.length} tarefa(s) em aberto · {data.tasks.length - open.length} concluída(s)</p>
        </div>
      </section>
      <div className="container py-5">
        {upcoming.length > 0 && (
          <aside className="mb-5 p-3" style={{ background: "#fff4ee" }} aria-label="Próximos prazos">
            <h2 className="h6 text-uppercase">Próximos prazos</h2>
            <ul className="mb-0">{upcoming.map((t) => <li key={t.id}>{t.title} — {new Date(t.due_date + "T12:00:00").toLocaleDateString("pt-BR")}</li>)}</ul>
          </aside>
        )}
        {data.projects.length === 0 ? (
          <p>Ainda não há projetos vinculados à sua conta. <Link to="/contato">Fale com a LeFul</Link> para iniciar um.</p>
        ) : data.projects.map((p) => (
          <TaskBoard key={p.id} project={p} tasks={data.tasks.filter((t) => t.project_id === p.id)} files={data.files.filter((f) => f.project_id === p.id)} invalidate={[["my-account"]]} />
        ))}
        <p className="mt-4"><Link to="/contato">Precisa de algo novo? Envie uma solicitação</Link></p>
      </div>
    </main>
  );
}
