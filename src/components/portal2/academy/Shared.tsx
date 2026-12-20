import type { ReactNode } from "react";
import { Link } from "@/lib/legacy-router";
export function Card({
  kind,
  state,
  title,
  children,
  id,
}: {
  kind: string;
  state: string;
  title: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <article className="ac-card">
      <div className="ac-label">{kind}</div>
      <h3 id={id}>{title}</h3>
      <strong className="ac-status">{state}</strong>
      {children}
    </article>
  );
}
export function Access() {
  return (
    <section id="academy-cta" className="p-tint p-section">
      <div className="p-wrap ac-grid">
        <h2>Como acessar</h2>
        <div>
          Consulte o catálogo e os programas públicos sem conta.{" "}
          <Link to="/cadastro">Criar conta</Link> é diferente de efetivar matrícula. Para retomar um
          curso em que já tem matrícula, entre em <Link to="/minha-conta">Minha conta</Link>.
          <p>Precisa de outro formato ou quer saber sobre turmas?</p>
          <Link to="/contato">Falar com a equipe</Link>
        </div>
      </div>
    </section>
  );
}
