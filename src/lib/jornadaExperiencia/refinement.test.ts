import { it, expect, vi } from "vitest";
import { webcrypto } from "node:crypto";
import {
  available,
  view,
  start,
  reduce,
  restore,
  serialize,
  seal,
  resume,
  type Action,
  type State,
} from "./index";
import { experiment } from "./engine";
import { routes, witness } from "./examples";
import { simulate } from "./simulation";
const setup = { id: "01B", persona: "PER-01", role: "PAP-01", seed: 14 };
const run = (g: State, ...a: Action[]) => a.reduce(reduce, g);
const plan = (n: string, ...cards: string[]): Action => ({
  type: "plan",
  plan: { intention: "INT-" + n, cards },
});
function stage(n: number, seed = 14, persona = "PER-01", role = "PAP-01") {
  let g = start({ ...setup, seed, persona, role });
  for (let i = 1; i < n; i++)
    g = run(
      g,
      { type: "roll" },
      { type: "strategy" },
      { type: "pass" },
      { type: "read" },
      { type: "advance" },
    );
  return reduce(g, { type: "roll" });
}
function apply(g: State, p: Action) {
  return run(g, { type: "strategy" }, p, { type: "twist" }, { type: "confirm" });
}
const last = (g: State) => g.history.at(-1)!;
const inspect = (g: State, n: number) =>
  reduce(g, { type: "investigate", id: g.round.situation + "-E" + n });
it("passe conserva investigação e pendências, sem conceder efeitos", () => {
  const g = inspect(stage(2), 2),
    h = run(g, { type: "strategy" }, { type: "pass" });
  expect(last(h)).toMatchObject({
    px: 10,
    score: { C: 10, I: 0, P: 0, S: 0, R: 0 },
    effective: [],
    resolved: [],
    cost: 0,
  });
  expect(last(h).consequence.difficulties.length).toBeGreaterThan(0);
  expect(h.indicators).toEqual(g.indicators);
  expect(h.rp).toBe(23);
  expect(h.open).toEqual(g.open);
});
it.each([
  [14, false, false],
  [7, false, true],
  [11, true, true],
] as const)("restrições técnicas na semente %i", (seed, local, operational) => {
  const g = apply(stage(5, seed), plan("05", "FUN-02", "FUN-03"));
  const h = last(g);
  expect(h.environment).toMatchObject({ id: "EVT-03", local, operational });
  expect(h.cost).toBe(+local * 2 + +operational * 3);
  expect(h.effective.includes("FUN-02")).toBe(local);
  expect(h.effective.includes("FUN-03")).toBe(operational);
  expect(h.resolved.includes("B-05")).toBe(local);
  expect(h.charges.reduce((a, b) => a + b.paid, 0)).toBe(h.cost);
});
it("prévia respeita o evento e não revela pilha ou texto oculto", () => {
  const g = stage(5, 6, "PER-04", "PAP-05");
  const v = view(g);
  expect(v.event).toBeNull();
  expect(v.clues.every((c) => c.text === null)).toBe(true);
  expect(JSON.stringify(v)).not.toContain('"pile"');
  expect(available(g, { type: "confirm" }).allowed).toBe(false);
  const h = reduce(g, { type: "ability" });
  expect(view(h).event?.id).toBe("EVT-03-R");
  expect(last(apply(h, plan("05", "FUN-02"))).event).toBe("EVT-03-R");
  expect(() => reduce(h, { type: "ability" })).toThrow();
});
it("adaptação após veto resolve B-05 sem cobrar carta retirada", () => {
  const h = run(
    stage(5),
    { type: "strategy" },
    plan("05", "FUN-02"),
    { type: "twist" },
    plan("08", "USA-07"),
    { type: "confirm" },
  );
  expect(last(h)).toMatchObject({ adapted: true, cost: 2, resolved: ["B-05"] });
});
it("mesma intervenção, cobertura distinta somente por observação revelada", () => {
  const compare = (persona: string, n: number) =>
    last(apply(inspect(stage(2, 1, persona), n), plan("04", "ACE-05")));
  const a = compare("PER-01", 2),
    b = compare("PER-04", 3);
  expect(b.px - a.px).toBe(5);
  expect(a.delta).toEqual(b.delta);
  expect(a.consequence.hypotheses).not.toEqual(b.consequence.hypotheses);
  expect(compare("PER-01", 1).score).toEqual(compare("PER-04", 1).score);
});
it("par da mesma dimensão pode obter 20 e diversidade isolada não pontua", () => {
  const h = last(apply(inspect(stage(4), 1), plan("02", "USA-04", "USA-06")));
  expect(h.detail).toMatchObject({ complement: 10, coverage: 5, mitigation: 5 });
  expect(h.score.S).toBe(20);
  expect(h.tradeoffs).toEqual([]);
  expect(last(apply(stage(2), plan("01", "ACE-01", "EMO-01"))).score.S).toBe(0);
});
it("reutilização em outro território volta a custar e produzir efeitos", () => {
  const a = apply(stage(1), plan("03", "ACE-06"));
  const b = apply(
    run(a, { type: "read" }, { type: "advance" }, { type: "roll" }),
    plan("01", "ACE-01", "ACE-06"),
  );
  expect(last(b)).toMatchObject({ cost: 4, effective: ["ACE-01", "ACE-06"] });
});
it("duas revisitas substituem o PX sem reaplicar efeito ou habilidade", () => {
  const a = apply(reduce(stage(6), { type: "ability" }), plan("10", "FUN-14"));
  const again = (g: State) =>
    run(g, { type: "read" }, { type: "revisit", id: g.round.situation }, { type: "roll" });
  const b = apply(again(a), plan("10", "FUN-14"));
  expect(b.px).toBe(0);
  expect(b.indicators).toEqual(a.indicators);
  expect(last(b).charges[0]?.status).toBe("redundante");
  const c = again(b);
  expect(() => reduce(c, { type: "ability" })).toThrow();
  const d = apply(c, plan("10", "EMO-14"));
  expect(d.px).toBe(last(d).px);
  expect(d.history.length).toBe(8);
  expect(() => again(d)).toThrow();
  expect(restore(serialize(d))).toEqual(d);
});
it("controle histórico mantém maior PX e bloqueio original", () => {
  let g = experiment(setup, 24, true);
  for (let i = 0; i < 5; i++)
    g = run(
      g,
      { type: "roll" },
      { type: "strategy" },
      { type: "pass" },
      { type: "read" },
      { type: "advance" },
    );
  const a = apply(reduce(g, { type: "roll" }), plan("10", "FUN-14"));
  const b = run(
    a,
    { type: "read" },
    { type: "revisit", id: a.round.situation },
    { type: "roll" },
    { type: "strategy" },
    { type: "pass" },
  );
  expect(b.px).toBe(a.px);
  expect(a.px).toBeGreaterThan(0);
});
it("snapshot oficial rejeita orçamento experimental, ação extra e valores fabricados", () => {
  const g = stage(1);
  for (const v of [
    experiment(setup, 30, false),
    { ...g, used: true },
    { ...g, px: 601 },
    { ...g, open: [] },
    { ...g, actions: [{ type: "roll", rp: 30 }] },
  ])
    expect(restore(JSON.stringify(v))).toBeNull();
});
it("assinatura detecta troca por outro histórico válido", async () => {
  vi.stubGlobal("crypto", webcrypto);
  try {
    const key = await webcrypto.subtle.generateKey({ name: "HMAC", hash: "SHA-256" }, false, [
      "sign",
      "verify",
    ]);
    const g = stage(1),
      raw = await seal(g, key as CryptoKey);
    expect(await resume(raw, key as CryptoKey)).toEqual(g);
    expect(
      await resume(
        JSON.stringify({ ...JSON.parse(raw), payload: serialize(stage(2)) }),
        key as CryptoKey,
      ),
    ).toBeNull();
  } finally {
    vi.unstubAllGlobals();
  }
});
it.each(["PER-01", "PER-04"])("três famílias válidas para %s", (persona) => {
  for (const route of routes) {
    const r = witness(persona, route);
    expect(r.success).toBe(true);
    expect(r.pending).toEqual([]);
    expect(r.spent).toBeLessThanOrEqual(24);
    expect(r.px).toBeLessThanOrEqual(600);
  }
});
it("replay de simulação e teto em todas as políticas", () => {
  for (const strategy of [
    "aleatória",
    "pertinência",
    "economia",
    "barreiras",
    "multidimensional",
  ] as const) {
    const run = () => simulate("PER-01", 14, strategy, 30);
    const r = run();
    expect(r).toEqual(run());
    expect(r.px).toBeLessThanOrEqual(600);
    expect(r.visits.every((h) => h.px <= 100 && h.remaining >= 0)).toBe(true);
  }
});
it("recuperação é possível com 24 RP mediante reserva", () => {
  const g = witness("PER-01", routes[0]!, true);
  expect(g.visits[1]!.inadequate).toHaveLength(1);
  expect(g.visits.at(-1)?.resolved).toEqual(["B-02"]);
  expect(g.success).toBe(true);
  expect(g.spent).toBeLessThanOrEqual(24);
});
