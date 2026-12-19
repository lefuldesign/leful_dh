import { reduce, type Action } from "./engine";
import { experiment } from "./engine";
import { report, view, type PublicState } from "./index";
import { next } from "./deck";
import type { Plan } from "./scoring";
export const strategies = [
  "aleatória",
  "pertinência",
  "economia",
  "barreiras",
  "multidimensional",
] as const;
export type Strategy = (typeof strategies)[number];

// Policy sees only cards in hand, the current brief and revealed restrictions.
function choose(v: PublicState, strategy: Strategy, draw: () => number): Plan | null {
  const s = v.situation,
    random = strategy === "aleatória";
  const prior = v.history.filter((h) => h.situation === s.id).flatMap((h) => h.effective);
  const hand = v.hand.filter(
    (c) =>
      random ||
      (!c.restriction &&
        !prior.includes(c.id) &&
        [...s.primaryCards, ...s.supportCards].includes(c.id)),
  );
  const candidates: { plan: Plan; rank: number }[] = [];
  for (const main of hand) {
    const rest = hand.filter((c) => c.id !== main.id);
    const match = main.intentions.find((t) => s.intentions.includes(t));
    const intention = match ?? s.intentions[0]!;
    for (const tail of [
      [],
      ...rest.map((c) => [c]),
      ...rest.flatMap((c, j) => rest.slice(j + 1).map((d) => [c, d])),
    ]) {
      const cards = [main, ...tail];
      const cost = cards.reduce((n, c) => n + (c.restriction ? 0 : c.cost), 0);
      if (cost > v.rp) continue;
      const primary = s.primaryCards.includes(main.id);
      const resolves = !!(
        s.barrier &&
        v.open.includes(s.barrier) &&
        match &&
        cards.some((c) => s.resolvers.includes(c.id))
      );
      const gain = cards.reduce(
        (n, c) => n + Object.values(c.effects).reduce((a, b) => a + b, 0),
        0,
      );
      const dimensions = new Set(cards.map((c) => c.dimension)).size;
      const rank = {
        aleatória: 0,
        pertinência: 30 * Number(primary) + 20 * Number(!!match) + 5 * tail.length - cost,
        economia: gain / cost,
        barreiras: 10000 * Number(resolves) + gain - 10 * cost + 20 * Number(!!match),
        multidimensional: 100 * dimensions + gain - cost,
      }[strategy];
      candidates.push({ plan: { cards: cards.map((c) => c.id), intention }, rank });
    }
  }
  if (!candidates.length) return null;
  if (random) return candidates[draw() % candidates.length]!.plan;
  const max = Math.max(...candidates.map((c) => c.rank));
  const ties = candidates.filter((c) => c.rank === max);
  return ties[draw() % ties.length]!.plan;
}

export function simulate(
  persona: string,
  seed: number,
  strategy: Strategy,
  budget = 24,
  control = false,
  error = false,
) {
  let g = experiment(
    {
      persona,
      seed,
      id: [persona, seed, strategy, budget, control, error].join("-"),
      role: "PAP-01",
    },
    budget,
    control,
  );
  const act = (a: Action) => {
    g = reduce(g, a);
  };
  // Independent stream for choices. No future event, evidence or deck inputs.
  const rng = { seed, rng: (seed ^ 0x9e3779b9) >>> 0 || 1, draws: 0 };
  const draw = () => next(rng);
  const random = strategy === "aleatória";
  for (let i = 0; i < 8; i++) {
    act({ type: "roll" });
    if (!g.used) act({ type: "ability" });
    const limit = random ? draw() % 3 : strategy === "economia" ? 0 : 1;
    let visible = view(g);
    for (const clue of [...visible.clues].reverse()) {
      if (visible.clues.filter((e) => e.consulted).length >= limit || clue.cost > visible.rp) break;
      if (!clue.consulted) {
        act({ type: "investigate", id: clue.id });
        visible = view(g);
      }
    }
    act({ type: "strategy" });
    const initial = choose(visible, strategy, draw);
    if (initial) {
      act({ type: "plan", plan: initial });
      act({ type: "twist" });
      const revealed = view(g);
      const blocked = revealed.hand.some((c) => c.restriction && initial.cards.includes(c.id));
      const revised = blocked && !random ? choose(revealed, strategy, draw) : initial;
      if (error && i === 1) {
        const wrong = revealed.hand.find(
          (c) =>
            ![...revealed.situation.primaryCards, ...revealed.situation.supportCards].includes(
              c.id,
            ),
        )!;
        act({ type: "plan", plan: { intention: "INT-01", cards: [wrong.id] } });
        act({ type: "confirm" });
      } else if (revised) {
        if (revised !== initial) act({ type: "plan", plan: revised });
        act({ type: "confirm" });
      } else act({ type: "pass" });
    } else act({ type: "pass" });
    act({ type: "read" });
    if (i < 5) act({ type: "advance" });
    else {
      const v = view(g);
      const target = v.history.find((h) =>
        h.consequence.pending.some(
          (b) => v.open.includes(b) && h.situation.endsWith("S" + b.slice(-2)),
        ),
      );
      if (i === 7 || v.rp < 2 || !target) {
        act({ type: "finish" });
        break;
      }
      act({ type: "revisit", id: random ? v.history[draw() % 6]!.situation : target.situation });
    }
  }
  return report(g);
}
