import css from "@/components/portal/workspace.css?url";
import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/reset-password")({
  ssr: false,
  head: () => ({
    links: [{ rel: "stylesheet", href: css }],
    meta: [
      { title: "Definir nova senha | LeFul" },
      { name: "description", content: "Defina uma nova senha para sua conta LeFul." },
      { property: "og:title", content: "Definir nova senha | LeFul" },
      { property: "og:description", content: "Defina uma nova senha para sua conta LeFul." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const [checking, setChecking] = useState(true);
  const [validLink, setValidLink] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    if (hash.get("type") !== "recovery") {
      setError("Este link de recuperação é inválido ou está incompleto. Solicite um novo link.");
      setChecking(false);
      return;
    }

    void supabase.auth.getSession().then(({ data }) => {
      if (data.session) setValidLink(true);
      else setError("Este link de recuperação expirou ou já foi usado. Solicite um novo link.");
      setChecking(false);
    });
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (password.length < 8) {
      setError("A nova senha deve ter pelo menos 8 caracteres.");
      return;
    }
    if (password !== confirmation) {
      setError("As senhas não coincidem.");
      return;
    }

    setSaving(true);
    const { error: updateError } = await supabase.auth.updateUser({ password });
    setSaving(false);
    if (updateError) {
      setError("Não foi possível atualizar a senha. Solicite um novo link e tente novamente.");
      return;
    }
    setSuccess(true);
  }

  return (
    <main className="ws-access lf-auth-page lf-grid">
      <div className="container py-5">
        <section
          className="card border-0 shadow-lg lf-auth-card lf-auth-card--reset mx-auto"
          aria-labelledby="reset-title"
        >
          <div className="card-body p-4 p-md-5">
            <span className="lf-badge lf-badge-blue mb-3">Recuperação de acesso</span>
            <h1 id="reset-title" className="h2 fw-bold mt-3">
              Definir nova senha
            </h1>
            {checking && (
              <p className="text-muted mt-4" role="status">
                Validando seu link de recuperação...
              </p>
            )}
            {error && (
              <div className="alert alert-danger mt-4" role="alert">
                <strong>Erro:</strong> {error}
              </div>
            )}
            {success ? (
              <div className="mt-4">
                <div className="alert alert-success" role="status">
                  <strong>Senha atualizada:</strong> seu acesso já está liberado.
                </div>
                <Link to="/minha-conta" className="btn btn-primary btn-lg">
                  Ir para Minha conta
                </Link>
              </div>
            ) : (
              validLink && (
                <form onSubmit={handleSubmit} className="mt-4" noValidate>
                  <div className="mb-3">
                    <label htmlFor="new-password" className="form-label fw-semibold">
                      Nova senha
                    </label>
                    <input
                      id="new-password"
                      type="password"
                      className="form-control form-control-lg"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      autoComplete="new-password"
                      required
                      minLength={8}
                      aria-describedby="password-help"
                    />
                    <div id="password-help" className="form-text">
                      Use pelo menos 8 caracteres.
                    </div>
                  </div>
                  <div className="mb-4">
                    <label htmlFor="confirm-password" className="form-label fw-semibold">
                      Repita a nova senha
                    </label>
                    <input
                      id="confirm-password"
                      type="password"
                      className="form-control form-control-lg"
                      value={confirmation}
                      onChange={(event) => setConfirmation(event.target.value)}
                      autoComplete="new-password"
                      required
                      minLength={8}
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg w-100"
                    disabled={saving || !password || !confirmation}
                  >
                    {saving ? "Salvando..." : "Salvar nova senha"}
                  </button>
                </form>
              )
            )}
            {!checking && !validLink && !success && (
              <Link to="/auth" className="btn btn-primary mt-3">
                Solicitar novo link
              </Link>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
