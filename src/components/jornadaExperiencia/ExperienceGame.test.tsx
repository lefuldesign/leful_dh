import { render, screen, fireEvent, waitFor, cleanup } from "@testing-library/react";
import { it, vi, expect, beforeEach, afterEach } from "vitest";
import {
  start,
  restore,
  serialize,
  reduce,
  view,
  reservation,
  available,
  type Action,
} from "@/lib/jornadaExperiencia";
import { experiment } from "@/lib/jornadaExperiencia/engine";
import { ExperienceGame } from "./ExperienceGame";
import { loadGame, saveGame } from "./storage";

vi.mock("./storage", () => ({ loadGame: vi.fn(), saveGame: vi.fn(), clearGame: vi.fn() }));
beforeEach(() => {
  vi.mocked(loadGame).mockResolvedValue(null);
  vi.mocked(saveGame).mockResolvedValue(true);
  Element.prototype.scrollIntoView = vi.fn();
});
afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});
const setup = { id: "demo", role: "PAP-01", persona: "PER-01", seed: 14 };
const button = (name: string | RegExp) => screen.getByRole("button", { name });
const click = (name: string | RegExp) => fireEvent.click(button(name));
async function setupGame() {
  render(<ExperienceGame />);
  await waitFor(() => expect(button("Iniciar jornada")).toBeEnabled());
  click("Iniciar jornada");
  click("Configurar missão");
}
it.each(["Desafio", "Aprendizagem"] as const)(
  "restaura %s com replay e orçamento autorizado",
  (mode) => {
    const g = reduce(start(setup, mode), { type: "roll" });
    expect(view(g).mode).toBe(mode);
    expect(restore(serialize(g))).toEqual(g);
    expect(restore(serialize({ ...g, rp: 999 }))).toBeNull();
  },
);
it("rejeita modo desconhecido, controle e orçamentos de laboratório", () => {
  expect(() => start(setup, "outro" as "Desafio")).toThrow();
  for (const g of [
    experiment(setup, 26, false),
    experiment(setup, 30, false),
    experiment(setup, 24, true),
  ])
    expect(restore(serialize(g))).toBeNull();
});
it("seleciona Rafael, Aprendizagem e pesquisador, investiga e salva", async () => {
  await setupGame();
  click(/^Rafael/);
  click(/^Pesquisador/);
  click(/^Aprendizagem/);
  click("Ver briefing");
  expect(screen.getByText("Rafael, 29 anos")).toBeInTheDocument();
  click("Entrar na arena");
  click("Lançar dado");
  click("Usar habilidade");
  expect(button(/Evidência 1/)).toBeDisabled();
  click(/Evidência 2/);
  expect(screen.getByText("27 RP")).toBeInTheDocument();
  expect(saveGame).toHaveBeenLastCalledWith(
    expect.objectContaining({ used: true, rp: 27, persona: "PER-04" }),
  );
  await screen.findByText("Salvo neste navegador");
});
it("seleciona principal e apoio, remove e mantém o plano na reviravolta", async () => {
  await setupGame();
  click("Ver briefing");
  click("Entrar na arena");
  click("Lançar dado");
  click("Definir estratégia");
  fireEvent.change(screen.getByLabelText("Intenção"), { target: { value: "INT-03" } });
  click(/^ACE-06/);
  click(/^VAL-10/);
  expect(screen.getByText(/Reserva · 2 RP/)).toBeInTheDocument();
  click(/Apoio 1 · VAL-10/);
  click("Revelar reviravolta");
  click("Confirmar intervenções");
  expect(screen.getByText(/manteve a estratégia/)).toBeInTheDocument();
  click("Ver conquista");
  expect(button("Avançar território")).toBeEnabled();
  await screen.findByText("Salvo neste navegador");
});
it("retoma partida e rejeita confirmação sem saldo", async () => {
  let g = start(setup);
  const act = (a: Action) => {
    g = reduce(g, a);
  };
  for (const cards of [
    ["VAL-01", "VAL-03", "VAL-10"],
    ["ACE-01", "ACE-05", "USA-07"],
    ["ACE-05", "USA-04", "VAL-03"],
    ["USA-04", "USA-06"],
  ]) {
    act({ type: "roll" });
    act({ type: "strategy" });
    act({ type: "plan", plan: { intention: "INT-03", cards } });
    act({ type: "twist" });
    act({ type: "confirm" });
    act({ type: "read" });
    act({ type: "advance" });
  }
  act({ type: "roll" });
  act({ type: "strategy" });
  act({ type: "plan", plan: { intention: "INT-08", cards: ["USA-07"] } });
  act({ type: "twist" });
  expect(available(g, { type: "confirm" }).allowed).toBe(false);
  expect(reservation(g, ["FUN-02", "USA-07"])).toBe(2);
  vi.mocked(loadGame).mockResolvedValue(restore(serialize(g)));
  render(<ExperienceGame />);
  fireEvent.click(await screen.findByText("Continuar partida"));
  expect(button("Confirmar intervenções")).toBeDisabled();
  expect(screen.getByText("RP insuficiente")).toBeInTheDocument();
  click("Passar sem intervir");
  click("Ver conquista");
  click("Avançar território");
  await screen.findByText("Salvo neste navegador");
});
it("apresenta uma mensagem para snapshot incompatível", async () => {
  vi.mocked(loadGame).mockRejectedValue(new Error("Registro incompatível"));
  render(<ExperienceGame />);
  expect(await screen.findByRole("alert")).toHaveTextContent("Registro incompatível");
  expect(screen.queryByText("Continuar partida")).toBeNull();
});
it("salva rascunho sem permitir executar uma estratégia incompleta", () => {
  const g = reduce(reduce(start(setup), { type: "roll" }), { type: "strategy" });
  const partial = reduce(g, { type: "draft", plan: { intention: "", cards: ["ACE-06"] } });
  expect(restore(serialize(partial))).toEqual(partial);
  expect(available(partial, { type: "twist" }).allowed).toBe(false);
  expect(
    available(partial, { type: "draft", plan: { intention: "", cards: ["ACE-06", "ACE-06"] } })
      .allowed,
  ).toBe(false);
});
