import { render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import type { ComponentType, ReactNode } from "react";
import { Route } from "@/routes/$";
vi.mock("@tanstack/react-router", () => ({
  createFileRoute: () => (options: unknown) => ({ options }),
  Link: ({ to, children }: { to: string; children: ReactNode }) => <a href={to}>{children}</a>,
}));
it("mantém o código 404 em tom escuro no fundo claro e oferece saídas", () => {
  const Page = Route.options.notFoundComponent as ComponentType;
  render(<Page />);
  expect(screen.getByText("LeFul · 404")).toHaveClass("text-dark");
  expect(screen.getByRole("link", { name: "Academy" })).toHaveAttribute("href", "/academy");
});
