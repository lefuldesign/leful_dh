import { experiment } from "./engine";
import { it, expect, describe } from "vitest";
import {
  start,
  reduce,
  report,
  eligible,
  serialize,
  restore,
  meetsGoal,
  iqe,
  type Action,
  type State,
} from "./index";
import { catalog, mission, validate, axes } from "./catalog";
import { next } from "./deck";
import { evaluate } from "./scoring";
import { simulate } from "./simulation";
const init = (role = "PAP-01", seed = 1, persona = "PER-01") =>
  start({ id: "teste", role, seed, persona });
const run = (g: State, ...a: Action[]) => a.reduce(reduce, g);
const roll = { type: "roll" } as const,
  strategy = { type: "strategy" } as const,
  twist = { type: "twist" } as const,
  confirm = { type: "confirm" } as const,
  read = { type: "read" } as const,
  advance = { type: "advance" } as const,
  finish = { type: "finish" } as const,
  pass = { type: "pass" } as const,
  ability = { type: "ability" } as const;
const plan = (intention: string, ...cards: string[]): Action => ({
  type: "plan",
  plan: { intention, cards },
});
const investigate = (id: string): Action => ({ type: "investigate", id });
function reach(n: number, g = init()) {
  for (let i = 1; i < n; i++) g = run(g, roll, strategy, pass, read, advance);
  return run(g, roll);
}
const last = (g: State) => g.history.at(-1)!;
it("valida os 12 JSON e rejeita dados corrompidos", () => {
  expect(validate(catalog)).toEqual(catalog);
  for (const change of [
    (d: typeof catalog) => (d.cards[0]!.cost = -1),
    (d: typeof catalog) => (d.cards[0]!.title = ""),
    (d: typeof catalog) => (d.personas[0]!.id = "PER-04"),
    (d: typeof catalog) => (d.situations[0]!.event = "?"),
    (d: typeof catalog) => (d.synergies[0]!.cards[0] = "?"),
    (d: typeof catalog) => (d.affinity.rows.effort[0] = 6),
    (d: typeof catalog) => (d.evidence[0]!.situation = "?"),
  ]) {
    const d = structuredClone(catalog);
    change(d);
    expect(() => validate(d)).toThrow();
  }
});
it("inicialização conforme JSON", () => {
  const g = init();
  expect(g.rp).toBe(24);
  expect(g.open).toHaveLength(3);
  expect(iqe(g.indicators)).toBe(48);
  expect(() => init("PAP-01", 0)).toThrow();
});
it("rejeita transição e confirmação repetida sem mutação", () => {
  const g = init(),
    raw = serialize(g);
  expect(() => reduce(g, twist)).toThrow();
  const h = run(g, roll, strategy, plan("INT-03", "ACE-06"), twist, confirm);
  expect(() => reduce(h, confirm)).toThrow();
  expect(h.rp).toBe(23);
  expect(serialize(g)).toBe(raw);
});
it("xorshift e D6 reproduzíveis e sem custo", () => {
  expect(next({ seed: 1, rng: 1, draws: 0 })).toBe(270369);
  const faces = new Set<number>();
  for (let i = 1; i <= 100; i++) {
    const g = reach(1, init("PAP-01", i));
    expect(g).toEqual(reach(1, init("PAP-01", i)));
    expect(g.rp).toBe(24);
    expect(g.px).toBe(0);
    expect(g.round.guide).toBe(axes[g.round.die - 1] ?? "livre");
    faces.add(g.round.die);
  }
  expect([...faces].sort()).toEqual([1, 2, 3, 4, 5, 6]);
});
it("evidência elegível única e habilidade", () => {
  const g = reach(1),
    a = investigate(eligible(g)[0]!.id);
  expect(run(g, a, a).rp).toBe(23);
  expect(() => run(g, investigate("MIS-01-S01-E3"))).toThrow();
  const h = run(g, ability);
  expect(h.rp).toBe(24);
  expect(h.round.evidence.length).toBe(1);
  expect(() => run(h, ability)).toThrow();
});
it("mão, compra, descarte, restrições e facilitador", () => {
  const g = run(reach(1, init("PAP-06")), strategy);
  for (const cards of [g.round.hand.slice(0, 4), ["ACE-06", "ACE-06"], [g.round.pile[0]!]])
    expect(() => run(g, plan("INT-03", ...cards))).toThrow();
  const h = run(g, plan("INT-03", "ACE-06"), twist, { type: "swap", id: "VAL-10" });
  expect(h.round.hand).toContain(g.round.pile[0]);
  expect(h.round.discard).toEqual(["VAL-10"]);
  expect(() => run(h, { type: "swap", id: "EMO-03" })).toThrow();
  expect(run(h, { type: "ability", id: "EMO-03" }).round.discard.length).toBe(2);
});
it("outros papéis e desconto atômico", () => {
  const prep = (role: string) => run(reach(2, init(role)), strategy);
  expect(run(prep("PAP-03"), { type: "ability", id: "ACE-01" }).round.discard.length).toBe(1);
  expect(run(prep("PAP-04"), ability).round.barrierShown).toBe("B-02");
  expect(run(prep("PAP-05"), ability).round.event).toBe("EVT-30");
  const g = run(prep("PAP-02"), plan("INT-01", "ACE-05"), twist);
  expect(() => run(g, { type: "confirm", discount: "ACE-01" })).toThrow();
  expect(run(g, { type: "confirm", discount: "ACE-05" })).toMatchObject({ rp: 22, used: true });
});
it("EVT-25 oferece evidência gratuita", () => {
  const g = run(reach(3), strategy, plan("INT-03", "ACE-06"), twist);
  expect(g.round.evidence.length).toBe(1);
  expect(g.rp).toBe(24);
});
it("EVT-01 e EVT-03 bloqueiam e permitem adaptar", () => {
  const g = run(reach(4), strategy, plan("INT-01", "ACE-05"), twist);
  expect(last(run(g, confirm))).toMatchObject({ blocked: ["ACE-05"], cost: 0 });
  expect(last(run(g, plan("INT-02", "USA-04", "USA-06"), confirm))).toMatchObject({
    adapted: true,
    tradeoffs: [],
  });
  expect(
    last(
      run(
        reach(
          5,
          experiment({ id: "controle", role: "PAP-01", seed: 1, persona: "PER-01" }, 24, true),
        ),
        strategy,
        plan("INT-05", "FUN-02", "FUN-03"),
        twist,
        confirm,
      ),
    ),
  ).toMatchObject({ blocked: ["FUN-02", "FUN-03"], cost: 0, resolved: [] });
});
it("S04 rubrica, sinergia e trade-off", () => {
  const g = reach(4);
  expect(
    last(
      run(
        g,
        ...eligible(g).map((e) => investigate(e.id)),
        strategy,
        plan("INT-02", "USA-04", "EMO-03"),
        twist,
        confirm,
      ),
    ),
  ).toMatchObject({
    score: { C: 20, I: 20, P: 20, S: 15, R: 15 },
    px: 90,
    cost: 3,
    delta: { ACE: 2, USA: 13, FUN: -5, EMO: 12, VAL: 0 },
  });
});
it("S05 65 PX e B-05", () => {
  const g = reach(5);
  expect(
    last(
      run(g, investigate(eligible(g)[0]!.id), strategy, plan("INT-08", "USA-07"), twist, confirm),
    ),
  ).toMatchObject({ px: 65, resolved: ["B-05"] });
});
it("B-06 exige registro e intenção coerente", () => {
  for (const p of [plan("INT-10", "EMO-14"), plan("INT-01", "FUN-14")])
    expect(run(reach(6), strategy, p, twist, confirm).open).toContain("B-06");
  expect(meetsGoal(6, { ACE: 90, USA: 90, FUN: 90, EMO: 90, VAL: 90 }, ["B-06"])).toBe(false);
});
it("efeito FUN-02 e mitigação em cenário sintético sem bloqueio", () => {
  const s = { ...catalog.situations[4]!, event: "EVT-30" };
  const score = (...cards: string[]) =>
    evaluate(s, { cards, intention: "INT-05" }, [], [], mission.initialDimensions, []);
  expect(score("FUN-02").delta.EMO).toBe(0);
  expect(score("FUN-02", "EMO-03").delta.EMO).toBe(12);
});
it("revisita paga sem repetir efeitos, conquista e limite", () => {
  const revisit: Action = { type: "revisit", id: "MIS-01-S06" };
  const g = run(reach(6), strategy, plan("INT-10", "EMO-14"), twist, confirm, read);
  const h = run(g, revisit, roll, strategy, plan("INT-10", "EMO-14"), twist, confirm, read);
  expect(h.rp).toBe(g.rp - 2);
  expect(h.px).toBe(0);
  expect(g.px).toBeGreaterThan(h.px);
  expect(h.indicators).toEqual(g.indicators);
  const j = run(h, revisit, roll, strategy, plan("INT-10", "FUN-14"), twist, confirm, read);
  expect(j.achievements).toContain("CON-06");
  expect(() => run(j, revisit)).toThrow();
});
it("snapshot versionado, retomada e rejeição segura", () => {
  const g = run(reach(3), strategy, plan("INT-03", "ACE-06"), twist);
  expect(run(restore(serialize(g))!, confirm)).toEqual(run(g, confirm));
  for (const raw of [
    "{",
    "null",
    serialize({ ...g, rp: 99 }),
    serialize({ ...g, version: 1 } as unknown as State),
  ])
    expect(restore(raw)).toBeNull();
});
it("esgota RP em jogo real, rejeita compra e permite passar", () => {
  let g = init();
  for (const cards of [
    ["VAL-01", "VAL-03", "VAL-10"],
    ["ACE-01", "ACE-05", "USA-07"],
    ["ACE-05", "USA-04", "VAL-03"],
    ["USA-04", "USA-06"],
  ]) {
    g = run(g, roll, strategy, plan("INT-03", ...cards), twist, confirm, read, advance);
  }
  expect(g.rp).toBe(0);
  g = run(g, roll, strategy, plan("INT-08", "USA-07"), twist);
  const raw = serialize(g);
  expect(() => run(g, confirm)).toThrow();
  expect(serialize(g)).toBe(raw);
  expect(report(run(g, pass, read, advance, roll, strategy, pass, read, finish)).success).toBe(
    false,
  );
});
describe.each(mission.personas)("%s", (persona) => {
  it("vence com todas as sementes 1 a 100", () => {
    for (let seed = 1; seed <= 100; seed++) {
      const result = simulate(persona, seed, "barreiras");
      expect(result.success).toBe(true);
      expect(result.spent).toBeLessThanOrEqual(24);
    }
  });
});
it("carta inadequada custa RP sem efeito nem diversidade", () => {
  const g = run(reach(1), strategy);
  const id = g.round.pile[0]!;
  const h = run(
    g,
    plan("INT-03", "ACE-06"),
    twist,
    { type: "swap", id: "VAL-10" },
    plan("INT-03", id),
    confirm,
  );
  expect(last(h)).toMatchObject({ inadequate: [id], effective: [], px: 0 });
  expect(h.rp).toBeLessThan(g.rp);
});
it("limita indicadores e exige seis territórios", () => {
  const v = { ACE: 99, USA: 99, FUN: 1, EMO: 99, VAL: 99 };
  const result = evaluate(
    catalog.situations[3]!,
    { cards: ["USA-04"], intention: "INT-02" },
    [],
    [],
    v,
    [],
  );
  expect(result.after).toEqual({ ACE: 100, USA: 100, FUN: 0, EMO: 100, VAL: 99 });
  expect(meetsGoal(5, v, [])).toBe(false);
  expect(meetsGoal(6, { ...v, ACE: 77 }, [])).toBe(true);
  expect(meetsGoal(6, { ...v, ACE: 76 }, [])).toBe(false);
});
it("revisita reaproveita evidência e preserva barreira resolvida", () => {
  const g = reach(6),
    a = investigate(eligible(g)[0]!.id);
  const h = run(
    g,
    a,
    strategy,
    plan("INT-10", "FUN-14"),
    twist,
    confirm,
    read,
    { type: "revisit", id: g.round.situation },
    roll,
  );
  const j = run(h, a, strategy, pass, read, finish);
  expect(j.rp).toBe(h.rp);
  expect(j.open).not.toContain("B-06");
  expect(restore(serialize(j))).toEqual(j);
});
