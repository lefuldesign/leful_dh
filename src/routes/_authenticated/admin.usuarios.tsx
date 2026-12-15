import { useState, type FormEvent } from "react";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { adminUsersOptions, createUserAccount, deleteUserAccount, setUserPassword, setUserRoles } from "@/lib/users.functions";
import { roleHelp, roleLabels, roleNames, type RoleName } from "@/lib/users-validation";

export const Route = createFileRoute("/_authenticated/admin/usuarios")({
  loader: ({ context }) => context.queryClient.ensureQueryData(adminUsersOptions),
  head: () => ({ meta: [{ title: "Usuários | Administração LeFul" }, { name: "robots", content: "noindex, nofollow" }] }),
  component: UsersAdmin,
});

const assignable = roleNames.filter((r) => r !== "student");

function UsersAdmin() {
  const { data } = useSuspenseQuery(adminUsersOptions);
  const qc = useQueryClient();
  const create = useServerFn(createUserAccount);
  const saveRoles = useServerFn(setUserRoles);
  const savePassword = useServerFn(setUserPassword);
  const remove = useServerFn(deleteUserAccount);
  const [form, setForm] = useState<{ name: string; email: string; password: string; role: RoleName }>({ name: "", email: "", password: "", role: "visitor" });
  const [filter, setFilter] = useState("");
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const [password, setPassword] = useState("");
  const [removing, setRemoving] = useState<string | null>(null);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function run(fn: () => Promise<unknown>, ok: string) {
    setBusy(true); setErr(""); setMsg("");
    try { await fn(); await Promise.all([qc.invalidateQueries({ queryKey: adminUsersOptions.queryKey }), qc.invalidateQueries({ queryKey: ["admin-clients"] })]); setMsg(ok); return true; }
    catch (e) { setErr(e instanceof Error && !e.message.startsWith("[") ? e.message : "Confira os dados informados."); return false; }
    finally { setBusy(false); }
  }
  const onCreate = async (e: FormEvent) => {
    e.preventDefault();
    if (await run(() => create({ data: form }), "Conta criada. Envie à pessoa o e-mail e a senha inicial.")) setForm({ name: "", email: "", password: "", role: form.role });
  };
  const shown = data.users.filter((u) => {
    const isStudent = u.roles.length === 0;
    if (filter === "student" ? !isStudent : filter && !u.roles.includes(filter as RoleName)) return false;
    return !search || `${u.name} ${u.email}`.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <main className="lf-cms-main container-fluid px-lg-5 py-5">
      <header className="mb-4">
        <span className="lf-badge lf-badge-blue mb-3">Acessos</span>
        <h1 className="display-6 fw-bold mt-3">Usuários e alunos</h1>
        <p className="lead">Crie contas, defina quem é administrador, cliente ou visitante convidado e acompanhe os alunos matriculados. Alunos criam a própria conta em “Cadastro”.</p>
      </header>
      {msg && <p className="alert alert-success" role="status">{msg}</p>}
      {err && <p className="alert alert-danger" role="alert">{err}</p>}

      <form className="row g-2 align-items-end mb-5" onSubmit={(e) => void onCreate(e)} aria-label="Nova conta">
        <h2 className="h5 fw-bold col-12">Nova conta</h2>
        <div className="col-lg-3"><label htmlFor="nu-name" className="form-label">Nome</label><input id="nu-name" className="form-control" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
        <div className="col-lg-3"><label htmlFor="nu-email" className="form-label">E-mail</label><input id="nu-email" type="email" className="form-control" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
        <div className="col-lg-2"><label htmlFor="nu-pass" className="form-label">Senha inicial</label><input id="nu-pass" className="form-control" required minLength={8} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>
        <div className="col-lg-2"><label htmlFor="nu-role" className="form-label">Tipo de acesso</label><select id="nu-role" className="form-select" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as RoleName })}>{roleNames.map((r) => <option key={r} value={r}>{roleLabels[r]}</option>)}</select></div>
        <div className="col-lg-2"><button className="btn lf-btn-orange w-100" disabled={busy}>Criar conta</button></div>
        <p className="small text-muted col-12 mb-0">{roleHelp[form.role]}</p>
      </form>

      <div className="d-flex flex-wrap gap-2 align-items-end mb-3">
        <div><label htmlFor="us-filter" className="form-label">Mostrar</label><select id="us-filter" className="form-select" value={filter} onChange={(e) => setFilter(e.target.value)}><option value="">Todas as contas ({data.users.length})</option>{roleNames.map((r) => <option key={r} value={r}>{roleLabels[r]}</option>)}</select></div>
        <div className="flex-grow-1"><label htmlFor="us-search" className="form-label">Buscar por nome ou e-mail</label><input id="us-search" className="form-control" value={search} onChange={(e) => setSearch(e.target.value)} /></div>
      </div>

      {shown.length === 0 ? <p>Nenhuma conta encontrada.</p> : (
        <ul className="list-group">
          {shown.map((u) => (
            <li key={u.id} className="list-group-item" data-testid={`user-${u.email}`}>
              <div className="d-flex flex-wrap justify-content-between align-items-start gap-2">
                <div>
                  <p className="fw-bold mb-0">{u.name || "Sem nome"} {u.id === data.me && <span className="badge bg-dark">Você</span>}</p>
                  <p className="small mb-1">{u.email}</p>
                  <p className="small text-muted mb-0">
                    {(u.roles.length ? u.roles.map((r) => roleLabels[r]) : ["Aluno"]).join(" · ")}
                    {u.courses.length > 0 && ` · matriculado em ${u.courses.length} curso(s)`}
                    {" · "}{u.lastSignIn ? `último acesso em ${new Date(u.lastSignIn).toLocaleDateString("pt-BR")}` : "nunca acessou"}
                  </p>
                </div>
                <div className="d-flex gap-2">
                  <button className="btn btn-sm btn-outline-primary" onClick={() => { setEditing(editing === u.id ? null : u.id); setPassword(""); }} aria-expanded={editing === u.id} aria-label={`Gerenciar ${u.email}`}>Gerenciar</button>
                  {u.id !== data.me && <button className="btn btn-sm btn-outline-danger" onClick={() => setRemoving(u.id)} aria-label={`Excluir ${u.email}`}>Excluir</button>}
                </div>
              </div>
              {removing === u.id && (
                <div className="alert alert-danger mt-3 mb-0">
                  <p className="fw-semibold">Excluir a conta de {u.email}? A pessoa perde o acesso e as matrículas.</p>
                  <button className="btn btn-danger me-2" disabled={busy} onClick={() => void run(() => remove({ data: { userId: u.id } }), "Conta excluída.").then(() => setRemoving(null))}>Confirmar exclusão</button>
                  <button className="btn btn-outline-dark" onClick={() => setRemoving(null)}>Cancelar</button>
                </div>
              )}
              {editing === u.id && (
                <div className="border-top mt-3 pt-3">
                  <fieldset disabled={busy}>
                    <legend className="h6">Tipos de acesso</legend>
                    {assignable.map((role) => {
                      const on = u.roles.includes(role);
                      const locked = role === "admin" && u.id === data.me;
                      return (
                        <div className="form-check" key={role}>
                          <input className="form-check-input" type="checkbox" id={`r-${u.id}-${role}`} checked={on} disabled={locked}
                            onChange={() => void run(() => saveRoles({ data: { userId: u.id, roles: on ? u.roles.filter((r) => r !== role) : [...u.roles, role] } }), "Permissões atualizadas.")} />
                          <label className="form-check-label" htmlFor={`r-${u.id}-${role}`}>{roleLabels[role]} <small className="text-muted">— {roleHelp[role]}</small></label>
                        </div>
                      );
                    })}
                  </fieldset>
                  <form className="d-flex flex-wrap gap-2 align-items-end mt-3" onSubmit={(e) => { e.preventDefault(); void run(() => savePassword({ data: { userId: u.id, password } }), "Nova senha definida.").then((ok) => ok && setPassword("")); }}>
                    <div><label htmlFor={`pw-${u.id}`} className="form-label">Definir nova senha</label><input id={`pw-${u.id}`} className="form-control" minLength={8} required value={password} onChange={(e) => setPassword(e.target.value)} /></div>
                    <button className="btn btn-outline-dark" disabled={busy}>Salvar senha</button>
                  </form>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
