import { useEffect, useRef, useState } from "react";
import { Menu, X, CircleUserRound, ArrowUpRight } from "lucide-react";
import { Link, useLocation } from "@/lib/legacy-router";
import { useAuth } from "@/lib/auth-context";
import identity from "@/assets/leful-official-identity.png.asset.json";

const links: [string, string][] = [
  ["/", "Início"],
  ["/servicos", "Soluções"],
  ["/projetos", "Portfólio"],
  ["/academy", "Academy"],
  ["/sobre", "A LeFul"],
  ["/contato", "Contato"],
];
function Signature() {
  const [src, setSrc] = useState("/favicon.png");
  useEffect(() => {
    const img = new Image();
    img.onload = () => setSrc(identity.url);
    img.src = identity.url;
    return () => {
      img.onload = null;
    };
  }, []);
  return (
    <Link to="/" className="p-sign">
      <img src={src} onError={() => setSrc("/favicon.png")} width="46" height="46" alt="" />
      LeFul Design House
    </Link>
  );
}
export function Navbar() {
  const { pathname } = useLocation();
  const { user, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const [error, setError] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const account = user ? "/minha-conta" : "/auth";
  return (
    <nav
      className="p2 p-nav"
      aria-label="Principal"
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) setOpen(false);
      }}
    >
      <div className="p-wrap p-bar">
        <Signature />
        <button
          type="button"
          ref={trigger}
          className="p-toggle"
          aria-controls="p-links"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />} Menu
        </button>
        <div id="p-links" className="p-links" data-open={open}>
          {links.map(([to, label]) => (
            <Link key={to} to={to} aria-current={pathname === to ? "page" : undefined}>
              {label}
            </Link>
          ))}
          {
            <Link className="p-account" to={account}>
              <CircleUserRound size={19} aria-hidden />
              Minha conta
            </Link>
          }
          {user && (
            <button
              type="button"
              onClick={async () => {
                try {
                  await signOut();
                  setOpen(false);
                  setError(false);
                } catch {
                  setError(true);
                }
              }}
            >
              Sair
            </button>
          )}
          {error && <span role="alert">Falha ao sair. Tente novamente.</span>}
        </div>
      </div>
    </nav>
  );
}
export function Footer() {
  return (
    <footer className="p2 p-foot">
      <div className="p-wrap">
        <div className="p-footgrid">
          <Signature />
          <nav aria-label="Rodapé">
            {(
              [
                ...links,
                ["/manifesto", "Manifesto"],
                ["/identidade-visual", "Identidade visual"],
                ["/politica", "Acessibilidade"],
              ] as [string, string][]
            ).map(([to, label]) => (
              <Link key={to} to={to}>
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="p-bar">
          <a href="https://www.leful.com.br">
            © LeFul Design House <ArrowUpRight size={16} aria-hidden />
          </a>
          <a href="#conteudo">Voltar ao conteúdo ↑</a>
        </div>
      </div>
    </footer>
  );
}
