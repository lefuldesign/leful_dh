import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { it, expect, vi, afterEach } from "vitest";
import {
  start,
  reduce,
  view,
  report,
  serialize,
  restore,
  type Action,
} from "@/lib/jornadaExperiencia";
import { Board } from "./art";
import { GameArena } from "./GameArena";
import { Tutorial } from "./Resources";
import { Report } from "./Report";

const initial = () => start({ id: "test", seed: 14, persona: "PER-01", role: "PAP-01" });
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});
it("organiza cinco eixos com a escala inicial da missão", () => {
  const g = view(initial());
  const { container } = render(<Board game={g} />);
  expect(Array.from(container.querySelectorAll("[data-axis]"), (el) => el.textContent)).toEqual([
    "ACE40",
    "USA45",
    "FUN65",
    "EMO35",
    "VAL55",
  ]);
  expect(g.iqe).toBe(48);
  expect(container.querySelectorAll(".je-radar polygon")).toHaveLength(6);
});
it("mantém seis territórios e o radar em texto", () => {
  render(
    <GameArena
      v={view(initial())}
      send={vi.fn()}
      can={() => ({ allowed: false, reason: null })}
      quote={() => 0}
    />,
  );
  expect(screen.getByLabelText("Radar em texto")).toHaveTextContent("Acessibilidade40");
  fireEvent.click(screen.getByText(/Tabuleiro em texto/));
  expect(document.querySelectorAll(".je-center li")).toHaveLength(6);
  expect(document.querySelector(".je-current")).toHaveTextContent("Descoberta");
});
it("atualiza o polígono após intervir e restaura o avanço", () => {
  let g = initial();
  const { container, rerender } = render(<Board game={view(g)} />);
  const shape = () => container.querySelector(".je-shape")?.getAttribute("points");
  const before = shape();
  const actions: Action[] = [
    { type: "roll" },
    { type: "strategy" },
    { type: "plan", plan: { intention: "INT-03", cards: ["ACE-06"] } },
    { type: "twist" },
    { type: "confirm" },
    { type: "read" },
    { type: "advance" },
  ];
  for (const action of actions) g = reduce(g, action);
  rerender(<Board game={view(restore(serialize(g))!)} />);
  expect(shape()).not.toBe(before);
  expect(container.querySelector(".je-current")).toHaveTextContent("Acesso");
});
it("permite avançar ou ignorar a orientação sem iniciar partida", () => {
  const close = vi.fn();
  render(<Tutorial close={close} />);
  fireEvent.click(screen.getByText("Próximo"));
  expect(screen.getByText(/RP são/)).toHaveTextContent("IQE");
  fireEvent.click(screen.getByText("Ignorar"));
  expect(close).toHaveBeenCalledOnce();
});
function finish() {
  let g = initial();
  for (let i = 0; i < 6; i++) {
    for (const type of [
      "roll",
      "strategy",
      "pass",
      "read",
      i === 5 ? "finish" : "advance",
    ] as const)
      g = reduce(g, { type });
  }
  return report(g);
}
it("mostra duas séries, sobreposição e tabela com cinco dimensões", () => {
  const { container } = render(<Report g={finish()} />);
  expect(container.querySelectorAll(".je-radar")).toHaveLength(3);
  expect(container.querySelectorAll("tbody tr")).toHaveLength(5);
  expect(container.querySelectorAll(".je-report section")).toHaveLength(7);
});
it("aciona a impressão do navegador", () => {
  const print = vi.spyOn(window, "print").mockImplementation(() => {});
  render(<Report g={finish()} />);
  fireEvent.click(screen.getByText(/Imprimir/));
  expect(print).toHaveBeenCalledOnce();
});
