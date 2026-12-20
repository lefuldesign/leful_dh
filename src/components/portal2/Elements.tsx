import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "@/lib/legacy-router";

export function Action({
  to,
  children,
  secondary = false,
}: {
  to: string;
  children: string;
  secondary?: boolean;
}) {
  return (
    <Link className={secondary ? "p-action p-outline" : "p-action"} to={to}>
      {children}
      <ArrowRight size={19} aria-hidden />
    </Link>
  );
}
export function Trail({ title }: { title?: string }) {
  return (
    <nav className="p-trail" aria-label="Navegação estrutural">
      <Link to="/">Início</Link> /{" "}
      {title ? (
        <>
          <Link to="/servicos">Soluções</Link> / <span aria-current="page">{title}</span>
        </>
      ) : (
        <span aria-current="page">Soluções</span>
      )}
    </nav>
  );
}
export function Row({
  to,
  label,
  description,
}: {
  to: string;
  label: string;
  description?: string;
}) {
  return (
    <Link className="p-row" to={to}>
      <span>
        {label}
        {description && <small>{description}</small>}
      </span>
      <ArrowUpRight aria-hidden />
    </Link>
  );
}
export function Contact({
  title = "Que projeto você tem em mente?",
  body = "Conte o que acontece hoje, quem participa e o que precisa mudar.",
  to = "/contato",
  label = "Conversar sobre um projeto",
}) {
  return (
    <section className="p-contact">
      <div className="p-wrap p-pair">
        <div>
          <h2>{title}</h2>
          <p>{body}</p>
        </div>
        <Action to={to}>{label}</Action>
      </div>
    </section>
  );
}
