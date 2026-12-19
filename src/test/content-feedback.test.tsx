import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ContentError, ContentNotFound } from "@/components/admin/ContentError";
import { renderErrorPage } from "@/lib/error-page";

const invalidate = vi.fn();
vi.mock("@tanstack/react-router", () => ({ useRouter: () => ({ invalidate }) }));

describe("Estados de conteúdo público", () => {
  it("anuncia a falha, foca o título e evita tentativas simultâneas", async () => {
    let finish!: () => void;
    invalidate.mockReturnValueOnce(
      new Promise<void>((resolve) => {
        finish = resolve;
      }),
    );
    render(<ContentError />);
    expect(screen.getByRole("heading")).toHaveFocus();
    expect(screen.getByRole("alert")).toHaveTextContent("indisponível");
    expect(document.body).not.toHaveTextContent(/administrador|permissão/i);
    const retry = screen.getByRole("button", { name: "Tentar novamente" });
    fireEvent.click(retry);
    fireEvent.click(retry);
    expect(invalidate).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("status")).toHaveTextContent("Carregando");
    finish();
    await waitFor(() => expect(retry).toHaveAttribute("aria-disabled", "false"));
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
  });

  it("distingue ausência de falha de serviço e fornece uma saída", () => {
    render(<ContentNotFound />);
    expect(screen.getByRole("heading", { name: "Conteúdo não encontrado" })).toHaveFocus();
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.getByRole("link", { name: "Voltar ao início" })).toHaveAttribute("href", "/");
  });

  it("fornece recuperação em português mesmo sem hidratação", () => {
    const page = new DOMParser().parseFromString(renderErrorPage(), "text/html");
    expect(page.documentElement.lang).toBe("pt-BR");
    expect(page.querySelector("main button")?.textContent).toBe("Tentar novamente");
    expect(page.querySelector("main a")?.getAttribute("href")).toBe("/");
  });
});
