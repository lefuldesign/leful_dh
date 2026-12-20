import { useState, type FormEvent } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  addTask,
  approveTask,
  deleteClientFile,
  deleteTask,
  getClientFileUrl,
  moveTask,
  registerClientFile,
} from "@/lib/portal.functions";
import { supabase } from "@/integrations/supabase/client";
import { CLIENT_BUCKET, formatBytes, uploadPath } from "@/lib/media";
import { taskColumns, type TaskStatus } from "@/lib/portal-validation";

type Task = {
  id: string;
  project_id: string;
  title: string;
  notes: string;
  status: string;
  due_date: string | null;
  approved_at?: string | null;
};
type ProjectFile = {
  id: string;
  project_id: string;
  title: string;
  size_bytes: number;
  created_at: string;
};
type Project = { id: string; title: string; description: string; due_date: string | null };

export function TaskBoard({
  project,
  tasks,
  files = [],
  invalidate,
  canDelete = false,
}: {
  project: Project;
  tasks: Task[];
  files?: ProjectFile[];
  invalidate: string[][];
  canDelete?: boolean;
}) {
  const qc = useQueryClient();
  const move = useServerFn(moveTask);
  const add = useServerFn(addTask);
  const remove = useServerFn(deleteTask);
  const approve = useServerFn(approveTask);
  const fileUrl = useServerFn(getClientFileUrl);
  const registerFile = useServerFn(registerClientFile);
  const removeFile = useServerFn(deleteClientFile);
  const [uploading, setUploading] = useState(false);
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const refresh = () => Promise.all(invalidate.map((k) => qc.invalidateQueries({ queryKey: k })));
  const run = async (fn: () => Promise<unknown>) => {
    setError("");
    try {
      await fn();
      await refresh();
      return true;
    } catch {
      setError("Não foi possível confirmar a alteração. Confira os dados e tente novamente.");
      return false;
    }
  };
  const done = tasks.filter((t) => t.status === "done").length;
  const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;

  async function change(id: string, status: TaskStatus) {
    setNotice("");
    if (await run(() => move({ data: { id, status } }))) {
      setNotice("Quadro atualizado. Confira o estado da tarefa.");
      document.getElementById("task-" + id)?.focus();
    }
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!title.trim()) return;
    setNotice("");
    const saved = await run(() =>
      add({ data: { projectId: project.id, title, notes: "", dueDate: dueDate || null } }),
    );
    if (saved) {
      setNotice("Lista de tarefas atualizada.");
      setTitle("");
      setDueDate("");
    }
  }

  async function download(id: string) {
    setError("");
    try {
      const { url } = await fileUrl({ data: { id } });
      window.location.assign(url);
    } catch {
      setError("Não foi possível baixar o arquivo. Tente novamente ou consulte a equipe.");
    }
  }
  async function upload(file: File) {
    setError("");
    setUploading(true);
    try {
      const path = uploadPath(file.name, Date.now(), project.id);
      const { error: upErr } = await supabase.storage
        .from(CLIENT_BUCKET)
        .upload(path, file, { contentType: file.type || "application/octet-stream" });
      if (upErr) setError("Não foi possível enviar o arquivo (até 100 MB).");
      else
        await run(() =>
          registerFile({
            data: { projectId: project.id, title: file.name.slice(0, 200), path, size: file.size },
          }),
        );
    } catch {
      setError("Não foi possível enviar o arquivo. Tente novamente.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <section className="ws-board mb-5" aria-labelledby={`p-${project.id}`}>
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-2">
        <div>
          <h2 tabIndex={-1} id={`p-${project.id}`} className="h4 mb-1">
            {project.title}
          </h2>
          {project.description && <p className="mb-1 text-muted">{project.description}</p>}
          {project.due_date && (
            <p className="small mb-0">
              Entrega prevista:{" "}
              {new Date(project.due_date + "T12:00:00").toLocaleDateString("pt-BR")}
            </p>
          )}
        </div>
        {tasks.length > 0 && (
          <p className="small mb-0">
            <strong>
              {done} de {tasks.length}
            </strong>{" "}
            tarefas concluídas · {pct}%
          </p>
        )}
      </div>
      <div className="lf-progress mb-3" aria-hidden="true">
        <span style={{ width: `${pct}%` }} />
      </div>
      {tasks.length === 0 ? (
        <p>Ainda não há tarefas. Adicione uma solicitação abaixo.</p>
      ) : (
        <p>
          Etapas concluídas sem aprovação registrada ·{" "}
          {tasks.filter((t) => t.status === "done" && !t.approved_at).length}. Confira a etapa antes
          de aprovar. A aprovação se aplica à tarefa. Movê-la de volta remove o aceite.
        </p>
      )}
      <p className="small">
        Use os botões de cada tarefa para mudar seu estado ou arraste o cartão entre colunas.
      </p>
      <div className="lf-kanban">
        {taskColumns.map((col, ci) => (
          <div
            key={col.status}
            className="lf-kanban-col"
            data-status={col.status}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              const id = e.dataTransfer.getData("text/plain");
              if (tasks.some((t) => t.id === id)) void change(id, col.status);
            }}
          >
            <h3>
              {col.label}{" "}
              <span className="text-muted">
                ({tasks.filter((t) => t.status === col.status).length})
              </span>
            </h3>
            {!tasks.some((t) => t.status === col.status) && <p className="small">Sem tarefas.</p>}
            {tasks
              .filter((t) => t.status === col.status)
              .map((t) => (
                <article
                  id={"task-" + t.id}
                  tabIndex={-1}
                  aria-label={t.title}
                  key={t.id}
                  className="lf-task"
                  draggable
                  onDragStart={(e) => e.dataTransfer.setData("text/plain", t.id)}
                >
                  <p className="fw-semibold mb-1">{t.title}</p>
                  {t.due_date && (
                    <p className="small text-muted mb-1">
                      Prazo: {new Date(t.due_date + "T12:00:00").toLocaleDateString("pt-BR")}
                    </p>
                  )}
                  <div className="d-flex flex-wrap gap-1">
                    {ci > 0 && (
                      <button
                        type="button"
                        aria-label={`Mover ${t.title} para ${taskColumns[ci - 1]!.label}`}
                        className="btn btn-sm btn-outline-secondary"
                        onClick={() => void change(t.id, taskColumns[ci - 1]!.status)}
                      >
                        ← {taskColumns[ci - 1]!.label}
                      </button>
                    )}
                    {ci < 2 && (
                      <button
                        type="button"
                        aria-label={`Mover ${t.title} para ${taskColumns[ci + 1]!.label}`}
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => void change(t.id, taskColumns[ci + 1]!.status)}
                      >
                        {taskColumns[ci + 1]!.label} →
                      </button>
                    )}
                    {canDelete && (
                      <button
                        type="button"
                        className="btn btn-sm btn-link text-danger"
                        aria-label={`Excluir tarefa ${t.title}`}
                        onClick={() => void run(() => remove({ data: { id: t.id } }))}
                      >
                        Excluir
                      </button>
                    )}
                    {col.status === "done" && !t.approved_at && (
                      <button
                        type="button"
                        className="btn btn-sm btn-dark"
                        aria-label={`Aprovar etapa ${t.title}`}
                        onClick={() => void run(() => approve({ data: { id: t.id } }))}
                      >
                        Aprovar etapa
                      </button>
                    )}
                  </div>
                  {t.approved_at && (
                    <p className="small fw-semibold text-success mt-1 mb-0">
                      Etapa aprovada em {new Date(t.approved_at).toLocaleDateString("pt-BR")}
                    </p>
                  )}
                </article>
              ))}
          </div>
        ))}
      </div>
      <p role="status">{notice}</p>
      <form className="row g-2 mt-2 align-items-end" onSubmit={submit}>
        <div className="col-md-7">
          <label className="form-label" htmlFor={`nt-${project.id}`}>
            Nova tarefa
          </label>
          <input
            id={`nt-${project.id}`}
            className="form-control"
            required
            maxLength={200}
            placeholder="Nova tarefa ou solicitação"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <label className="form-label" htmlFor={`nd-${project.id}`}>
            Prazo opcional
          </label>
          <input
            id={`nd-${project.id}`}
            type="date"
            className="form-control"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>
        <div className="col-md-2">
          <button
            className="btn lf-btn-orange w-100"
            type="submit"
            aria-label={`Adicionar tarefa em ${project.title}`}
          >
            Adicionar
          </button>
        </div>
      </form>
      <div className="mt-4" aria-label={`Entregáveis de ${project.title}`} role="group">
        <h3 className="h6 text-uppercase">Entregáveis e documentos</h3>
        {files.length === 0 ? (
          <p className="small text-muted mb-2">Nenhum arquivo disponível ainda.</p>
        ) : (
          <ul className="list-unstyled mb-2">
            {files.map((f) => (
              <li
                key={f.id}
                className="d-flex flex-wrap align-items-center gap-2 py-1 border-bottom"
              >
                <span className="flex-grow-1">
                  {f.title}{" "}
                  <small className="text-muted">
                    · {formatBytes(f.size_bytes)} ·{" "}
                    {new Date(f.created_at).toLocaleDateString("pt-BR")}
                  </small>
                </span>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-primary"
                  aria-label={`Baixar ${f.title}`}
                  onClick={() => void download(f.id)}
                >
                  Baixar
                </button>
                {canDelete && (
                  <button
                    type="button"
                    className="btn btn-sm btn-link text-danger"
                    onClick={() => void run(() => removeFile({ data: { id: f.id } }))}
                    aria-label={`Excluir arquivo ${f.title}`}
                  >
                    Excluir
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
        {canDelete && (
          <label className={`btn btn-sm btn-outline-dark mb-0${uploading ? " disabled" : ""}`}>
            {uploading ? "Enviando…" : "Enviar entregável"}
            <input
              type="file"
              className="visually-hidden"
              disabled={uploading}
              aria-label={`Enviar entregável para ${project.title}`}
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = "";
                if (file) void upload(file);
              }}
            />
          </label>
        )}
      </div>
      {error && (
        <p role="alert" className="text-danger mt-2">
          {error}
        </p>
      )}
    </section>
  );
}
