import { useState } from "react";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { adminMessagesOptions, updateMessage } from "@/lib/users.functions";

export const Route = createFileRoute("/_authenticated/admin/mensagens")({
  loader: ({ context }) => context.queryClient.ensureQueryData(adminMessagesOptions),
  head: () => ({ meta: [{ title: "Mensagens | Administração LeFul" }, { name: "robots", content: "noindex, nofollow" }] }),
  component: MessagesAdmin,
});

function MessagesAdmin() {
  const { data } = useSuspenseQuery(adminMessagesOptions);
  const qc = useQueryClient();
  const update = useServerFn(updateMessage);
  const [onlyOpen, setOnlyOpen] = useState(true);
  const [err, setErr] = useState("");
  const act = async (id: string, action: "handled" | "reopen" | "delete") => {
    setErr("");
    try { await update({ data: { id, action } }); await qc.invalidateQueries({ queryKey: adminMessagesOptions.queryKey }); }
    catch (e) { setErr(e instanceof Error ? e.message : "Não foi possível atualizar."); }
  };
  const open = data.filter((m) => !m.handled);
  const shown = onlyOpen ? open : data;
  return (
    <main className="lf-cms-main container-fluid px-lg-5 py-5">
      <header className="mb-4">
        <span className="lf-badge lf-badge-blue mb-3">Contato</span>
        <h1 className="display-6 fw-bold mt-3">Mensagens recebidas</h1>
        <p className="lead">Tudo o que chega pelo formulário de contato fica guardado aqui. {open.length} aguardando resposta.</p>
      </header>
      <div className="form-check mb-3"><input className="form-check-input" type="checkbox" id="only-open" checked={onlyOpen} onChange={(e) => setOnlyOpen(e.target.checked)} /><label className="form-check-label" htmlFor="only-open">Mostrar só as que aguardam resposta</label></div>
      {err && <p className="alert alert-danger" role="alert">{err}</p>}
      {shown.length === 0 ? <p>Nenhuma mensagem {onlyOpen ? "aguardando resposta" : "recebida"}.</p> : shown.map((m) => (
        <article key={m.id} className="border-top border-dark py-3">
          <div className="d-flex flex-wrap justify-content-between gap-2">
            <h2 className="h5 fw-bold mb-1">{m.name} {m.handled && <span className="badge bg-success">Atendida</span>}</h2>
            <p className="small text-muted mb-1">{new Date(m.created_at).toLocaleString("pt-BR")}</p>
          </div>
          <p className="small mb-2">{[m.email, m.phone, m.company, m.subject].filter(Boolean).join(" · ")}</p>
          <p style={{ whiteSpace: "pre-wrap" }}>{m.message}</p>
          <div className="d-flex flex-wrap gap-2">
            <a className="btn btn-sm lf-btn-orange" href={`mailto:${m.email}?subject=${encodeURIComponent("LeFul — retorno ao seu contato")}`}>Responder por e-mail</a>
            <button className="btn btn-sm btn-outline-dark" onClick={() => void act(m.id, m.handled ? "reopen" : "handled")}>{m.handled ? "Reabrir" : "Marcar como atendida"}</button>
            <button className="btn btn-sm btn-outline-danger" onClick={() => void act(m.id, "delete")} aria-label={`Excluir mensagem de ${m.name}`}>Excluir</button>
          </div>
        </article>
      ))}
    </main>
  );
}
