import { useState, type FormEvent } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { addTask, deleteTask, moveTask } from "@/lib/portal.functions";
import { taskColumns, type TaskStatus } from "@/lib/portal-validation";

type Task = { id: string; project_id: string; title: string; notes: string; status: string; due_date: string | null };
type Project = { id: string; title: string; description: string; due_date: string | null };

export function TaskBoard({ project, tasks, invalidate, canDelete = false }: { project: Project; tasks: Task[]; invalidate: string[][]; canDelete?: boolean }) {
  const qc = useQueryClient();
  const move = useServerFn(moveTask);
  const add = useServerFn(addTask);
  const remove = useServerFn(deleteTask);
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");
  const refresh = () => Promise.all(invalidate.map((k) => qc.invalidateQueries({ queryKey: k })));
  const run = async (fn: () => Promise<unknown>) => { setError(""); try { await fn(); await refresh(); } catch (e) { setError(e instanceof Error ? e.message : "Erro inesperado."); } };
  const done = tasks.filter((t) => t.status === "done").length;
  const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!title.trim()) return;
    await run(() => add({ data: { projectId: project.id, title, notes: "", dueDate: dueDate || null } }));
    setTitle(""); setDueDate("");
  }

  return (
    <section className="mb-5" aria-labelledby={`p-${project.id}`}>
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-2">
        <div>
          <h2 id={`p-${project.id}`} className="h4 mb-1">{project.title}</h2>
          {project.description && <p className="mb-1 text-muted">{project.description}</p>}
          {project.due_date && <p className="small mb-0">Entrega prevista: {new Date(project.due_date + "T12:00:00").toLocaleDateString("pt-BR")}</p>}
        </div>
        <p className="small mb-0"><strong>{pct}%</strong> concluído · {done} de {tasks.length} tarefas</p>
      </div>
      <div className="lf-progress mb-3" aria-hidden="true"><span style={{ width: `${pct}%` }} /></div>
      <div className="lf-kanban">
        {taskColumns.map((col, ci) => (
          <div key={col.status} className="lf-kanban-col" data-status={col.status}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => { const id = e.dataTransfer.getData("text/plain"); if (id) void run(() => move({ data: { id, status: col.status } })); }}>
            <h3>{col.label} <span className="text-muted">({tasks.filter((t) => t.status === col.status).length})</span></h3>
            {tasks.filter((t) => t.status === col.status).map((t) => (
              <article key={t.id} className="lf-task" draggable onDragStart={(e) => e.dataTransfer.setData("text/plain", t.id)}>
                <p className="fw-semibold mb-1">{t.title}</p>
                {t.due_date && <p className="small text-muted mb-1">Prazo: {new Date(t.due_date + "T12:00:00").toLocaleDateString("pt-BR")}</p>}
                <div className="d-flex flex-wrap gap-1">
                  {ci > 0 && <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => void run(() => move({ data: { id: t.id, status: taskColumns[ci - 1]!.status as TaskStatus } }))}>← {taskColumns[ci - 1]!.label}</button>}
                  {ci < 2 && <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => void run(() => move({ data: { id: t.id, status: taskColumns[ci + 1]!.status as TaskStatus } }))}>{taskColumns[ci + 1]!.label} →</button>}
                  {canDelete && <button type="button" className="btn btn-sm btn-link text-danger" onClick={() => void run(() => remove({ data: { id: t.id } }))}>Excluir</button>}
                </div>
              </article>
            ))}
          </div>
        ))}
      </div>
      <form className="row g-2 mt-2" onSubmit={submit}>
        <div className="col-md-7"><label className="visually-hidden" htmlFor={`nt-${project.id}`}>Nova tarefa</label><input id={`nt-${project.id}`} className="form-control" placeholder="Nova tarefa ou solicitação" value={title} onChange={(e) => setTitle(e.target.value)} /></div>
        <div className="col-md-3"><label className="visually-hidden" htmlFor={`nd-${project.id}`}>Prazo</label><input id={`nd-${project.id}`} type="date" className="form-control" value={dueDate} onChange={(e) => setDueDate(e.target.value)} /></div>
        <div className="col-md-2"><button className="btn lf-btn-orange w-100" type="submit">Adicionar</button></div>
      </form>
      {error && <p role="alert" className="text-danger mt-2">{error}</p>}
    </section>
  );
}
