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

async function arena() {
  await setupGame();
  click("Ver briefing");
  click("Entrar na arena");
  await screen.findByText("Salvo neste navegador");
}
const focusMode = "Focar na arena";
it("ativa a arena compacta, anuncia o estado e mantém os controles", async () => {
  await arena();
  click(focusMode);
  expect(button(focusMode)).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByRole("main")).toHaveAttribute("data-immersive", "true");
  expect(screen.getByText(/Modo imersivo ativado/)).toBeInTheDocument();
  for (const label of [
    "Salvar partida",
    "Biblioteca de cartas",
    "Configurações",
    "Portal",
    "Tutorial",
    "Manual",
  ])
    expect(button(label)).toBeEnabled();
});
it("desativa o modo sem perder a investigação ou salvar outra partida", async () => {
  await arena();
  click("Lançar dado");
  const face = screen.getByText(/Face [1-6]/).textContent;
  const count = vi.mocked(saveGame).mock.calls.length;
  click(focusMode);
  click(focusMode);
  expect(button(focusMode)).toHaveAttribute("aria-pressed", "false");
  expect(screen.getByText(/Face [1-6]/).textContent).toBe(face);
  expect(saveGame).toHaveBeenCalledTimes(count);
  await screen.findByText("Salvo neste navegador");
});
it("preserva intenção, principal e apoio ao alternar durante a reviravolta", async () => {
  await arena();
  click("Lançar dado");
  click("Definir estratégia");
  fireEvent.change(screen.getByLabelText("Intenção"), { target: { value: "INT-03" } });
  click(/^ACE-06/);
  click(/^VAL-10/);
  click(focusMode);
  expect(screen.getByLabelText("Plano selecionado")).toHaveTextContent("Reserva total · 2 RP");
  click("Revelar reviravolta");
  click(focusMode);
  expect(screen.getByLabelText("Intenção")).toHaveValue("INT-03");
  for (const name of [/^ACE-06/, /^VAL-10/])
    expect(button(name)).toHaveAttribute("aria-pressed", "true");
  expect(button("Confirmar intervenções")).toBeEnabled();
  await screen.findByText("Salvo neste navegador");
});
it("mantém o modo com o manual aberto e devolve o foco ao sair pelo teclado", async () => {
  await arena();
  const proto = HTMLDialogElement.prototype;
  const original = Object.getOwnPropertyDescriptors(proto);
  Object.assign(proto, {
    showModal(this: HTMLDialogElement) {
      this.open = true;
    },
    close(this: HTMLDialogElement) {
      this.open = false;
    },
  });
  try {
    click(focusMode);
    click("Manual");
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    expect(button(focusMode)).toHaveAttribute("aria-pressed", "true");
    click("Fechar Manual");
    fireEvent.keyDown(document, { key: "Escape" });
    expect(button(focusMode)).toHaveFocus();
    expect(button(focusMode)).toHaveAttribute("aria-pressed", "false");
  } finally {
    for (const method of ["showModal", "close"] as const) {
      if (original[method]) Object.defineProperty(proto, method, original[method]);
      else Reflect.deleteProperty(proto, method);
    }
  }
});
it("restaura o portal institucional e permite continuar a partida", async () => {
  await arena();
  click(focusMode);
  click("Portal");
  expect(screen.getByRole("main")).not.toHaveAttribute("data-immersive");
  click("Continuar partida");
  expect(button(focusMode)).toHaveAttribute("aria-pressed", "false");
  expect(button("Lançar dado")).toBeEnabled();
});

it("faz a rodada guiada sem gravar, preserva a partida salva e devolve o foco", async () => {
  const saved = reduce(start(setup), { type: "roll" });
  vi.mocked(loadGame).mockResolvedValue(saved);
  render(<ExperienceGame />);
  await screen.findByRole("button", { name: "Continuar partida" });
  click("Experimentar uma rodada");
  expect(screen.getByRole("heading", { name: "Qual prazo Marina deve seguir?" })).toHaveFocus();
  expect(screen.getByText(/Página inicial e edital informam datas diferentes/)).toBeVisible();
  click(/Confirmar o prazo oficial/);
  expect(screen.getByRole("heading", { name: "O que mudou para Marina?" })).toHaveFocus();
  expect(screen.getByText(/Marina encontra uma única data/)).toBeVisible();
  expect(screen.getByText(/Consequência simulada/)).toBeVisible();
  const details = screen.getByText("Ver detalhes da avaliação").closest("details");
  expect(details).not.toHaveAttribute("open");
  fireEvent.click(screen.getByText("Ver detalhes da avaliação"));
  expect(details).toHaveAttribute("open");
  click("Experimentar outra decisão");
  expect(screen.getByRole("heading", { name: "Qual prazo Marina deve seguir?" })).toHaveFocus();
  expect(screen.queryByText(/Marina encontra uma única data/)).not.toBeInTheDocument();
  click(/Reescrever as instruções/);
  expect(screen.getByText(/os dois prazos ainda se contradizem/)).toBeVisible();
  click("Voltar ao portal do jogo");
  expect(button("Experimentar uma rodada")).toHaveFocus();
  expect(button("Continuar partida")).toBeEnabled();
  expect(saveGame).not.toHaveBeenCalled();
  click("Continuar partida");
  expect(screen.getByText(/Face [1-6]/)).toBeVisible();
});

it("vai da rodada guiada à configuração original sem começar ou salvar uma partida", async () => {
  render(<ExperienceGame />);
  click("Experimentar uma rodada");
  click(/Mostrar as etapas e o prazo/);
  expect(screen.getByText(/Marina consegue planejar as próximas etapas/)).toBeVisible();
  click("Ir para a jornada completa");
  expect(screen.getByRole("heading", { name: "Central de missões" })).toHaveFocus();
  click("Configurar missão");
  expect(screen.getByRole("heading", { name: "Configure sua jornada" })).toBeVisible();
  expect(saveGame).not.toHaveBeenCalled();
});
