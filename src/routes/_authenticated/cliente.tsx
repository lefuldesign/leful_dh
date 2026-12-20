import { WorkspaceHeading } from "@/components/portal/Workspace";
import { ContentError } from "@/components/admin/ContentError";
import { WorkspacePending } from "@/components/portal/Workspace";
import css from "@/components/portal/workspace.css?url";
import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { TaskBoard } from "@/components/portal/TaskBoard";
import { myAccountOptions } from "@/lib/portal.functions";

export const Route = createFileRoute("/_authenticated/cliente")({
  errorComponent: ContentError,
  pendingComponent: WorkspacePending,
  loader: ({ context }) => context.queryClient.ensureQueryData(myAccountOptions),
  head: () => ({
    links: [{ rel: "stylesheet", href: css }],
    meta: [
      { title: "LeFul Workspace | Área do cliente" },
      {
        name: "description",
        content:
          "Acompanhe os projetos contratados com a LeFul: tarefas a fazer, fazendo e feitas.",
      },
      { property: "og:title", content: "LeFul Workspace | Área do cliente" },
      { property: "og:description", content: "Acompanhe seus projetos com a LeFul." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ClientPage,
});

function ClientPage() {
  const { data } = useSuspenseQuery(myAccountOptions);
  const open = data.tasks.filter((t) => t.status !== "done");
  const upcoming = [...open]
    .filter((t) => t.due_date)
    .sort((a, b) => String(a.due_date).localeCompare(String(b.due_date)))
    .slice(0, 3);
  return (
    <main className="p2 ws">
      <WorkspaceHeading title="LeFul Workspace">
        <p className="p-lead">
          Acompanhe seus projetos contratados, confira os arquivos e revise as etapas concluídas.
        </p>
        {data.projects.length > 0 && (
          <nav aria-label="Projetos vinculados" className="ws-links">
            {data.projects.map((p) => (
              <a key={p.id} href={"#p-" + p.id}>
                {p.title}
              </a>
            ))}
          </nav>
        )}
      </WorkspaceHeading>
      <div className="p-wrap p-section">
        {data.projects.length > 0 && (
          <p>
            Projetos vinculados · {data.projects.length} &nbsp; Tarefas em aberto · {open.length}{" "}
            &nbsp; Concluídas · {data.tasks.length - open.length}
          </p>
        )}
        {upcoming.length > 0 && (
          <aside
            className="mb-5 p-3"
            style={{ background: "#fff4ee" }}
            aria-label="Prazos em aberto"
          >
            <h2 className="h6 text-uppercase">Prazos em aberto</h2>
            <ul className="mb-0">
              {upcoming.map((t) => (
                <li key={t.id}>
                  <a href={"#p-" + t.project_id}>
                    {data.projects.find((p) => p.id === t.project_id)?.title} · {t.title}
                  </a>{" "}
                  — {new Date(t.due_date + "T12:00:00").toLocaleDateString("pt-BR")}
                </li>
              ))}
            </ul>
          </aside>
        )}
        {data.projects.length === 0 ? (
          <p>
            Ainda não há projetos vinculados à sua conta.{" "}
            <Link to="/contato">Fale com a LeFul</Link> para iniciar um.
          </p>
        ) : (
          data.projects.map((p) => (
            <TaskBoard
              key={p.id}
              project={p}
              tasks={data.tasks.filter((t) => t.project_id === p.id)}
              files={data.files.filter((f) => f.project_id === p.id)}
              invalidate={[["my-account"]]}
            />
          ))
        )}
        <p className="mt-4">
          <Link to="/contato">Falar com a LeFul pelo contato institucional</Link>. Evite enviar
          informações confidenciais pelo formulário.
        </p>
      </div>
    </main>
  );
}
