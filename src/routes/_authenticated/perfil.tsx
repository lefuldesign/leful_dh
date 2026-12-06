import { useState, type FormEvent } from "react";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";

import { useAuth } from "@/lib/auth-context";
import { profileQueryOptions, updateMyProfile } from "@/lib/profile.functions";
import { validateProfileInput } from "@/lib/profile-validation";

export const Route = createFileRoute("/_authenticated/perfil")({
  loader: ({ context }) => context.queryClient.ensureQueryData(profileQueryOptions),
  head: () => ({
    meta: [
      { title: "Meu perfil | LeFul" },
      { name: "description", content: "Gerencie seu nome e foto de perfil na área administrativa LeFul." },
      { property: "og:title", content: "Meu perfil | LeFul" },
      { property: "og:description", content: "Gerencie seu nome e foto de perfil na área administrativa LeFul." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  const { user } = useAuth();
  const { data: profile } = useSuspenseQuery(profileQueryOptions);
  const queryClient = useQueryClient();
  const saveProfile = useServerFn(updateMyProfile);
  const [fullName, setFullName] = useState(profile.full_name);
  const [avatarUrl, setAvatarUrl] = useState(profile.avatar_url ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const initials = fullName.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase() || "LF";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess(false);
    const validationError = validateProfileInput({ fullName, avatarUrl });
    if (validationError) {
      setError(validationError);
      return;
    }

    setSaving(true);
    try {
      const saved = await saveProfile({ data: { fullName, avatarUrl } });
      queryClient.setQueryData(profileQueryOptions.queryKey, saved);
      setFullName(saved.full_name);
      setAvatarUrl(saved.avatar_url ?? "");
      setSuccess(true);
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Não foi possível salvar o perfil.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="lf-grid" style={{ minHeight: "100vh", padding: "10rem 0 5rem" }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-9 col-xl-8">
            <nav aria-label="Navegação estrutural" className="mb-4"><Link to="/admin" className="text-decoration-none">← Voltar à administração</Link></nav>
            <section className="card border-0 shadow-lg lf-auth-card" aria-labelledby="profile-title">
              <div className="card-body p-4 p-md-5">
                <span className="lf-badge lf-badge-blue mb-3">Conta pessoal</span>
                <h1 id="profile-title" className="h2 fw-bold mt-3">Meu perfil</h1>
                <p className="text-muted">Estas informações são visíveis somente para você nesta área restrita.</p>

                <div className="d-flex flex-wrap align-items-center gap-4 my-4">
                  {avatarUrl.startsWith("https://") ? (
                    <img src={avatarUrl} alt={`Foto de ${fullName || "usuário"}`} className="lf-profile-avatar" />
                  ) : (
                    <div className="lf-profile-avatar" aria-label={`Iniciais ${initials}`}>{initials}</div>
                  )}
                  <div>
                    <p className="fw-bold mb-1">{fullName || "Complete seu nome"}</p>
                    <p className="text-muted mb-0">{user?.email}</p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} noValidate>
                  <div className="mb-3">
                    <label htmlFor="profile-name" className="form-label fw-semibold">Nome completo</label>
                    <input id="profile-name" className="form-control form-control-lg" value={fullName} onChange={(event) => setFullName(event.target.value)} autoComplete="name" required minLength={2} maxLength={100} />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="profile-avatar" className="form-label fw-semibold">Endereço HTTPS da foto</label>
                    <input id="profile-avatar" type="url" className="form-control" value={avatarUrl} onChange={(event) => setAvatarUrl(event.target.value)} placeholder="https://exemplo.com/minha-foto.jpg" maxLength={500} aria-describedby="avatar-help" />
                    <div id="avatar-help" className="form-text">Use o endereço público de uma imagem quadrada para melhor enquadramento.</div>
                  </div>

                  {error && <div className="alert alert-danger" role="alert"><strong>Erro:</strong> {error}</div>}
                  {success && <div className="alert alert-success" role="status"><strong>Sucesso:</strong> seu perfil foi atualizado.</div>}

                  <button type="submit" className="btn btn-primary btn-lg" disabled={saving}>{saving ? "Salvando..." : "Salvar alterações"}</button>
                </form>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
