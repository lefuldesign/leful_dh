import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import type { ReactNode } from "react";
import Home from "@/components/portal2/Home";
import Services, { ServiceDetail } from "@/components/portal2/Services";
import { Navbar } from "@/components/portal2/Chrome";
import { catalogSlug } from "@/lib/catalog-navigation";

vi.mock("@/lib/legacy-router", () => ({
  useLocation: () => ({ pathname: "/" }),
  Link: ({
    to,
    children,
    state,
    ...props
  }: {
    to: string;
    children: ReactNode;
    state?: { assunto: string };
  }) => (
    <a href={to} data-topic={state?.assunto} {...props}>
      {children}
    </a>
  ),
}));
vi.mock("@/lib/auth-context", () => ({ useAuth: () => ({ user: null }) }));
const item = {
  id: "abc",
  titulo: "Auditoria de Conformidade NBR 17225",
  metricas: ["Zero autuações"],
  descricao: "Garantia absoluta",
};
describe("Portal 2.0", () => {
  it("permite sair do menu por Escape e devolve o foco", () => {
    render(<Navbar />);
    const menu = screen.getByRole("button", { name: "Menu" });
    fireEvent.click(menu);
    expect(menu).toHaveAttribute("aria-expanded", "true");
    const account = screen.getByRole("link", { name: "Minha conta" });
    expect(account).toHaveAttribute("href", "/auth");
    fireEvent.keyDown(account, { key: "Escape" });
    expect(menu).toHaveFocus();
    expect(menu).toHaveAttribute("aria-expanded", "false");
    expect(document.querySelector('a[href^="/admin"]')).toBeNull();
  });
  it("preserva edição da Home e diferencia o jogo", () => {
    render(<Home pageText={{ text_002: "Casa de teste", text_059: "Ver catálogo" }} />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Casa de teste");
    expect(screen.getByText("Ver catálogo")).toHaveAttribute("href", "/servicos");
    expect(screen.getByText(/Jornada da Experiência/).closest("a")).toHaveAttribute(
      "href",
      "/jornada-da-experiencia",
    );
  });
  it("não recria uma oferta removida", () => {
    render(<Services content={{}} projectContent={{}} />);
    expect(screen.getByRole("status")).toHaveTextContent("Nenhum serviço");
    expect(screen.queryByText(item.titulo)).toBeNull();
  });
  it("usa o ID da oferta publicada e preserva o destino personalizado", () => {
    render(
      <Services
        content={{
          areasAtuacaoData: [
            { ...item, cta: { link: "/contato-especial", texto: "Falar com a equipe" } },
          ],
        }}
        projectContent={{}}
      />,
    );
    expect(screen.getByRole("link", { name: /Conhecer o serviço/ })).toHaveAttribute(
      "href",
      "/servicos/" + catalogSlug(item),
    );
    expect(screen.getByText("Falar com a equipe")).toHaveAttribute("href", "/contato-especial");
    expect(document.body).not.toHaveTextContent(/Zero autuações|Garantia absoluta/);
  });
  it("leva o assunto ao contato sem liberar a minuta interna por padrão", () => {
    render(<ServiceDetail item={item} items={[item]} />);
    expect(screen.getByText("Conversar sobre este serviço")).toHaveAttribute(
      "data-topic",
      item.titulo,
    );
    expect(document.body).not.toHaveTextContent(
      /Prévia interna S1|Zero autuações|Garantia absoluta/,
    );
  });
});
