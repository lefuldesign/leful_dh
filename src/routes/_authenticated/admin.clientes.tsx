import { ContentError } from "@/components/admin/ContentError";
import { WorkspacePending } from "@/components/portal/Workspace";
import css from "@/components/portal/workspace.css?url";
import { useState, type FormEvent } from "react";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { TaskBoard } from "@/components/portal/TaskBoard";
import {
  adminClientsOptions,
  createClientAccount,
  createClientProject,
} from "@/lib/portal.functions";

export const Route = createFileRoute("/_authenticated/admin/clientes")({
  errorComponent: ContentError,
  pendingComponent: WorkspacePending,
  loader: ({ context }) => context.queryClient.ensureQueryData(adminClientsOptions),
  head: () => ({
    links: [{ rel: "stylesheet", href: css }],
    meta: [
      { title: "Clientes | Administração LeFul" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ClientsAdmin,
});

function ClientsAdmin() {
  const { data } = useSuspenseQuery(adminClientsOptions);
  const qc = useQueryClient();
  const createClient = useServerFn(createClientAccount);
  const createProject = useServerFn(createClientProject);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [c, setC] = useState({ name: "", email: "", password: "" });
  const [p, setP] = useState({ clientId: "", title: "", description: "", dueDate: "" });
  const [selected, setSelected] = useState("");

  async function run(fn: () => Promise<unknown>, ok: string) {
    setErr("");
    setMsg("");
    try {
      await fn();
      await qc.invalidateQueries({ queryKey: adminClientsOptions.queryKey });
      setMsg(ok);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Erro inesperado.");
    }
  }
  const onClient = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void run(
      () => createClient({ data: c }),
      "Cliente cadastrado. Siga o procedimento seguro de entrega de acesso.",
    ).then(() => setC({ name: "", email: "", password: "" }));
  };
  const onProject = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void run(
      () => createProject({ data: { ...p, dueDate: p.dueDate || null } }),
      "Projeto criado.",
    );
  };
  const shown = data.projects.filter((x) => !selected || x.client_id === selected);

  return (
    <main className="p2 ws ws-admin p-3 p-lg-5">
      <nav aria-label="Localização">
        <Link to="/admin">Administração</Link> / LeFul Workspace
      </nav>
      <span className="p-tag">LeFul Workspace</span>
      <h1 className="h2 mt-1 mb-4">Clientes e projetos</h1>
      <p>
        Organize trabalhos contratados. Para editar cases públicos, acesse o{" "}
        <Link to="/admin/projetos">portfólio</Link>.
      </p>
      <div className="row g-4 mb-5">
        <form className="col-lg-6" onSubmit={onClient}>
          <h2 className="h5">Cadastrar cliente</h2>
          <label className="d-block" htmlFor="ws-Nome">
            Nome do cliente
          </label>
          <input
            id="ws-Nome"
            className="form-control mb-2"
            placeholder="Nome"
            required
            value={c.name}
            onChange={(e) => setC({ ...c, name: e.target.value })}
          />
          <label className="d-block" htmlFor="ws-E-mail">
            E-mail do cliente
          </label>
          <input
            id="ws-E-mail"
            className="form-control mb-2"
            type="email"
            placeholder="E-mail"
            required
            value={c.email}
            onChange={(e) => setC({ ...c, email: e.target.value })}
          />
          <label className="d-block" htmlFor="ws-Senha">
            Senha inicial
          </label>
          <input
            id="ws-Senha"
            className="form-control mb-2"
            type="password"
            autoComplete="new-password"
            placeholder="Senha inicial (mín. 8)"
            minLength={8}
            required
            value={c.password}
            onChange={(e) => setC({ ...c, password: e.target.value })}
          />
          <button className="btn lf-btn-orange">Cadastrar cliente</button>
        </form>
        <form className="col-lg-6" onSubmit={onProject}>
          <h2 className="h5">Novo projeto contratado</h2>
          <label className="d-block" htmlFor="ws-Cliente">
            Cliente do projeto
          </label>
          <select
            id="ws-Cliente"
            className="form-select mb-2"
            required
            value={p.clientId}
            onChange={(e) => setP({ ...p, clientId: e.target.value })}
          >
            <option value="">Escolha o cliente</option>
            {data.clients.map((x) => (
              <option key={x.id} value={x.id}>
                {x.name || x.email}
              </option>
            ))}
          </select>
          <label className="d-block" htmlFor="ws-Título">
            Título do projeto
          </label>
          <input
            id="ws-Título"
            className="form-control mb-2"
            placeholder="Título do projeto"
            required
            value={p.title}
            onChange={(e) => setP({ ...p, title: e.target.value })}
          />
          <label className="d-block" htmlFor="ws-Escopo">
            Escopo
          </label>
          <textarea
            id="ws-Escopo"
            className="form-control mb-2"
            placeholder="Escopo e entregáveis"
            value={p.description}
            onChange={(e) => setP({ ...p, description: e.target.value })}
          />
          <label className="d-block" htmlFor="ws-Entrega">
            Entrega prevista
          </label>
          <input
            id="ws-Entrega"
            className="form-control mb-2"
            type="date"
            value={p.dueDate}
            onChange={(e) => setP({ ...p, dueDate: e.target.value })}
          />
          <button className="btn lf-btn-orange">Criar projeto</button>
        </form>
      </div>
      {msg && (
        <p role="status" className="text-success">
          {msg}
        </p>
      )}
      {err && (
        <p role="alert" className="text-danger">
          {err}
        </p>
      )}
      <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
        <label htmlFor="filtro-cli" className="mb-0">
          Filtrar por cliente
        </label>
        <select
          id="filtro-cli"
          className="form-select w-auto"
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
        >
          <option value="">Todos os clientes</option>
          {data.clients.map((x) => (
            <option key={x.id} value={x.id}>
              {x.name || x.email}
            </option>
          ))}
        </select>
      </div>
      {shown.length === 0 ? (
        <p>
          {selected
            ? "Nenhum projeto para este cliente. Selecione todos para rever a lista."
            : "Nenhum projeto cadastrado."}
        </p>
      ) : (
        shown.map((proj) => {
          const cli = data.clients.find((x) => x.id === proj.client_id);
          return (
            <div key={proj.id}>
              <p className="small text-uppercase mb-0">{cli?.name || cli?.email}</p>
              <TaskBoard
                project={proj}
                tasks={data.tasks.filter((t) => t.project_id === proj.id)}
                files={data.files.filter((f) => f.project_id === proj.id)}
                invalidate={[["admin-clients"]]}
                canDelete
              />
            </div>
          );
        })
      )}
    </main>
  );
}
