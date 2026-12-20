import css from "@/components/portal/workspace.css?url";
import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/cadastro")({
  head: () => ({
    links: [{ rel: "stylesheet", href: css }],
    meta: [
      { title: "Cadastro de aluno | LeFul Academy" },
      {
        name: "description",
        content:
          "Crie sua conta de aluno na LeFul Academy e matricule-se nos cursos de Design, Tecnologia e Educação.",
      },
      { property: "og:title", content: "Cadastro de aluno | LeFul Academy" },
      {
        property: "og:description",
        content: "Crie sua conta de aluno e matricule-se nos cursos da LeFul Academy.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SignupPage,
});

function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    if (password.length < 8) {
      setError("A senha precisa ter pelo menos 8 caracteres.");
      return;
    }
    setStatus("sending");
    const { data, error: err } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name },
        emailRedirectTo: `${window.location.origin}/minha-conta`,
      },
    });
    if (err) {
      setError("Não foi possível criar a conta. Confira os dados ou use outra senha.");
      setStatus("idle");
      return;
    }
    if (data.session) {
      window.location.assign("/minha-conta");
      return;
    }
    setStatus("sent");
  }

  return (
    <main className="ws-access">
      <section className="lf-portal-hero">
        <div className="container">
          <span className="lf-kicker">LeFul Academy</span>
          <h1 className="display-5 mt-2">Criar conta de estudante</h1>
          <p className="lead col-lg-7">
            O cadastro permite acessar Minha conta. A matrícula em um curso é uma etapa separada.
            Para projetos contratados, fale com a equipe da LeFul.
          </p>
        </div>
      </section>
      <section className="container py-5" style={{ maxWidth: 560 }}>
        {status === "sent" ? (
          <div role="status">
            <h2 className="h4">Confira seu e-mail</h2>
            <p>
              Enviamos um link de confirmação para {email}. Depois de confirmar, você entra direto
              na sua conta.
            </p>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <div className="mb-3">
              <label htmlFor="su-name" className="form-label">
                Nome completo
              </label>
              <input
                id="su-name"
                className="form-control"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
              />
            </div>
            <div className="mb-3">
              <label htmlFor="su-email" className="form-label">
                E-mail
              </label>
              <input
                id="su-email"
                type="email"
                className="form-control"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>
            <div className="mb-3">
              <label htmlFor="su-pass" className="form-label">
                Senha (mínimo 8 caracteres)
              </label>
              <input
                id="su-pass"
                type="password"
                className="form-control"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
              />
            </div>
            {error && (
              <p role="alert" className="text-danger">
                {error}
              </p>
            )}
            <button
              type="submit"
              className="btn btn-lg lf-btn-orange w-100"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Criando conta…" : "Criar conta"}
            </button>
            <p className="mt-3 small">
              Já tem conta? <Link to="/auth">Entrar</Link>
            </p>
          </form>
        )}
      </section>
    </main>
  );
}
