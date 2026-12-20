import css from "@/components/portal/workspace.css?url";
import { useState, type FormEvent } from "react";
import { createFileRoute, Link, redirect, useNavigate } from "@tanstack/react-router";

import { supabase } from "@/integrations/supabase/client";
import identityAsset from "@/assets/leful-official-identity.png.asset.json";
import { getSafeRedirect } from "@/lib/auth";

type AuthSearch = { redirect?: string };

export const Route = createFileRoute("/auth")({
  ssr: false,
  validateSearch: (search: Record<string, unknown>): AuthSearch => {
    return typeof search["redirect"] === "string" ? { redirect: search["redirect"] } : {};
  },
  beforeLoad: async ({ search }) => {
    const { data } = await supabase.auth.getUser();
    if (data.user) throw redirect({ to: getSafeRedirect(search.redirect), replace: true });
  },
  head: () => ({
    links: [{ rel: "stylesheet", href: css }],
    meta: [
      { title: "Entrar na LeFul" },
      {
        name: "description",
        content: "Acesse seus cursos, projetos e atividades conforme o vínculo com a LeFul.",
      },
      { property: "og:title", content: "Entrar na LeFul" },
      {
        property: "og:description",
        content: "Acesse seus cursos, projetos e atividades conforme o vínculo com a LeFul.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const search = Route.useSearch();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [recovery, setRecovery] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    if (recovery) {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      setLoading(false);
      if (resetError) {
        setError("Não foi possível enviar a recuperação. Confira o e-mail e tente novamente.");
        return;
      }
      setMessage("Se houver uma conta com este e-mail, enviaremos as instruções de recuperação.");
      return;
    }

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setLoading(false);
    if (signInError) {
      setError(
        signInError.message === "Email not confirmed"
          ? "Confirme seu e-mail antes de entrar."
          : "E-mail ou senha incorretos. Tente novamente.",
      );
      return;
    }

    await navigate({ to: getSafeRedirect(search.redirect), replace: true });
  }

  return (
    <main className="ws-access lf-auth-page lf-grid">
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-11 col-lg-10 col-xl-9">
            <section className="card border-0 shadow-lg lf-auth-card" aria-labelledby="auth-title">
              <aside className="lf-auth-brand" aria-label="LeFul Design House">
                <img
                  onError={(e) => {
                    e.currentTarget.hidden = true;
                  }}
                  src={identityAsset.url}
                  alt="LeFul"
                  width="1227"
                  height="1227"
                  fetchPriority="high"
                />
                <p className="lf-auth-brand-name">LeFul Design House</p>
                <p className="lf-auth-brand-pillars">Design · Tecnologia · Educação</p>
                <div className="lf-divider" aria-hidden="true" />
                <p className="lf-auth-brand-note">
                  Um espaço para organizar a marca,
                  <br />
                  conectar ideias e cuidar de cada projeto.
                </p>
              </aside>
              <div className="card-body p-4 p-md-5 lf-auth-form">
                <span className="lf-auth-eyebrow">Minha conta</span>
                <h1 aria-live="polite" id="auth-title" className="h2 fw-bold mt-3 lf-auth-heading">
                  {recovery ? "Recuperar senha" : "Entrar na LeFul"}
                </h1>
                <p className="text-muted mb-4">
                  {recovery
                    ? "Informe seu e-mail para receber um link seguro de recuperação."
                    : "Acesse seus cursos, projetos e atividades conforme o vínculo com a LeFul."}
                </p>

                <form onSubmit={handleSubmit} noValidate>
                  <div className="mb-3">
                    <label htmlFor="auth-email" className="form-label fw-semibold">
                      E-mail
                    </label>
                    <input
                      id="auth-email"
                      type="email"
                      className="form-control form-control-lg"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      autoComplete="email"
                      required
                      aria-required="true"
                      placeholder="nome@exemplo.com"
                    />
                  </div>

                  {!recovery && (
                    <div className="mb-3">
                      <label htmlFor="auth-password" className="form-label fw-semibold">
                        Senha
                      </label>
                      <input
                        id="auth-password"
                        type="password"
                        className="form-control form-control-lg"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        autoComplete="current-password"
                        required
                        aria-required="true"
                      />
                    </div>
                  )}

                  {error && (
                    <div className="alert alert-danger" role="alert">
                      <strong>Erro:</strong> {error}
                    </div>
                  )}
                  {message && (
                    <div className="alert alert-success" role="status">
                      <strong>Verifique seu e-mail:</strong> {message}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn btn-primary btn-lg w-100"
                    disabled={loading || !email.trim() || (!recovery && !password)}
                  >
                    {loading ? "Aguarde..." : recovery ? "Enviar recuperação" : "Entrar"}
                  </button>
                </form>

                <button
                  type="button"
                  className="btn btn-link px-0 mt-3"
                  onClick={() => {
                    document.getElementById("auth-email")?.focus();
                    setRecovery((value) => !value);
                    setError("");
                    setMessage("");
                  }}
                >
                  {recovery ? "Voltar para o login" : "Esqueci minha senha"}
                </button>
                <p className="small text-muted mt-3 mb-0 lf-auth-access-note">
                  Para estudar, <Link to="/cadastro">crie uma conta de estudante</Link>. Para
                  acessar projetos contratados, use o e-mail vinculado pela equipe ou{" "}
                  <Link to="/contato">fale com a LeFul</Link>.
                </p>
              </div>
            </section>
            <div className="text-center mt-4">
              <Link to="/" className="btn btn-outline-primary">
                Voltar ao site
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
