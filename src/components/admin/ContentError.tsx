import { useRouter } from "@tanstack/react-router";
export function ContentError() {
  const router = useRouter();
  return (
    <main className="container py-5">
      <h1 className="h3">Não foi possível abrir este conteúdo</h1>
      <p>Verifique sua conexão e, na administração, se a conta tem permissão de administrador.</p>
      <button className="btn btn-primary" onClick={() => void router.invalidate()}>
        Tentar novamente
      </button>
    </main>
  );
}
export function ContentNotFound() {
  return (
    <main className="container py-5">
      <h1 className="h3">Conteúdo não encontrado</h1>
    </main>
  );
}
