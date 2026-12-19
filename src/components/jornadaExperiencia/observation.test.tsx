import { afterEach, expect, it, vi } from "vitest";
import { cleanup, render, screen, fireEvent } from "@testing-library/react";
import { start, reduce, serialize } from "@/lib/jornadaExperiencia";
import { Lab } from "./Lab";
import { Session, items } from "./observation";

const game = () =>
  start({ id: "private-game-id", role: "PAP-01", persona: "PER-01", seed: 14 }, "Desafio");
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});
it("exige consentimento e ativação distintos", () => {
  const set = vi.fn();
  render(<Lab session={null} set={set} close={vi.fn()} />);
  const button = screen.getByText("Ativar observação");
  expect(button).toBeDisabled();
  fireEvent.click(screen.getByRole("checkbox"));
  expect(set).not.toHaveBeenCalled();
  fireEvent.click(button);
  expect(set).toHaveBeenCalledWith(expect.any(Session));
});
it("recusa não cria sessão nem registra eventos", () => {
  const log = vi.spyOn(Session.prototype, "log"),
    set = vi.fn();
  render(<Lab session={null} set={set} close={vi.fn()} />);
  fireEvent.click(screen.getByText("Continuar sem participar"));
  expect(set).not.toHaveBeenCalled();
  expect(log).not.toHaveBeenCalled();
});
it("observa transições sem alterar o estado nem expor o identificador salvo", () => {
  const s = new Session("", ""),
    g = game(),
    next = reduce(g, { type: "roll" }),
    before = serialize(next);
  s.enter(g);
  s.action({ type: "roll" }, g, next);
  expect(serialize(next)).toEqual(before);
  expect(g).toEqual(game());
  const files = s.export()!;
  expect(files.eventos).toContain('"dado"');
  expect(files.eventos).toContain("INVESTIGATION");
  expect(files.sessao).not.toContain(g.id);
  expect(before).not.toContain(s.id);
});
it("desconta intervalos ocultos inclusive sobrepostos ao portal", () => {
  let t = 100;
  vi.spyOn(performance, "now").mockImplementation(() => t);
  const s = new Session("", ""),
    g = game();
  s.enter(g);
  t += 10;
  s.log("ocultar");
  t += 5;
  s.log("portal");
  t += 5;
  s.log("mostrar");
  t += 10;
  s.enter(g, true);
  t += 30;
  s.stop();
  expect(JSON.parse(s.export()!.sessao).indicadores).toMatchObject({
    ativo_ms: 40,
    interrupcao_ms: 20,
    partida_ms: 60,
    momento_SITUATION_ms: 40,
  });
});
it("interrupção congela eventos e exclusão descarta respostas e exportação", () => {
  const s = new Session("", "");
  s.stop();
  const before = s.export();
  s.log("manual");
  s.enter(game());
  expect(s.export()).toEqual(before);
  s.answers[items[0]!.key] = "Não se aplica";
  s.erase();
  expect(s.export()).toBeNull();
  expect(s.answers).toEqual({});
});
it("separa indicadores e respostas ausentes em CSV e JSON", () => {
  const s = new Session("", "");
  s.stop();
  const files = s.export()!;
  expect(files.respostas.split("\r\n")).toHaveLength(16);
  expect(files.respostas).toContain('"NA"');
  expect(files.indicadores).not.toContain("Acessibilidade1");
  expect(JSON.parse(files.sessao).respostas.Acessibilidade1).toBeNull();
  expect(files.sessao).not.toContain("iqe");
});
it("encerra ao trocar de partida e não combina duas missões", () => {
  const s = new Session("", "");
  s.enter(game());
  s.enter({ ...game(), seed: 7 });
  expect(s.active).toBe(false);
  expect(JSON.parse(s.export()!.sessao).meta.semente).toBe(14);
});
it("repete a proveniência em todos os CSV sem atribuir um commit ao ambiente de testes", () => {
  const s = new Session("", "");
  s.stop();
  const files = s.export()!;
  expect(JSON.parse(files.sessao).meta).toMatchObject({
    commit: null,
    versao: "03E",
    esquema: "03D.1",
  });
  for (const table of [files.eventos, files.indicadores, files.respostas]) {
    for (const row of table.split("\r\n").slice(1))
      expect(row.startsWith('"' + s.id + '","MVP 0.4","03E","03D.1","NA",')).toBe(true);
  }
});
