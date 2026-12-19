import { modes, eligible, reduce, type State, type Action } from "./engine";
import { catalog, lookup, card } from "./catalog";
import { conditions, restriction } from "./context";
import { iqe } from "./scoring";

export function available(g: State, a: Action) {
  try {
    reduce(g, a);
    return { allowed: true, reason: null };
  } catch (e) {
    return { allowed: false, reason: e instanceof Error ? e.message : "Ação inválida" };
  }
}
export function reservation(g: State, ids: string[], discount?: string) {
  const e = g.round.event
    ? conditions(lookup(catalog.situations, g.round.situation), g.seed, g.control)
    : null;
  return ids.reduce(
    (sum, id) =>
      sum +
      (e && restriction(e, card(id))
        ? 0
        : card(id).cost -
          Number(id === discount && available(g, { type: "confirm", discount }).allowed)),
    0,
  );
}
export function view(g: State) {
  const r = g.round;
  const s = lookup(catalog.situations, r.situation);
  const event = r.event ? conditions(s, g.seed, g.control) : null;
  return structuredClone({
    phase: g.phase,
    mode: g.budget === modes.Desafio ? "Desafio" : "Aprendizagem",
    budget: g.budget,
    territories: catalog.situations.map((t) => ({
      id: t.id,
      name: t.stage,
      visits: g.history.filter((h) => h.situation === t.id).length,
      current: s.id === t.id,
      critical: !!t.barrier && g.open.includes(t.barrier),
      revisit: available(g, { type: "revisit", id: t.id }).allowed,
    })),
    persona: lookup(catalog.personas, g.persona),
    role: g.role,
    used: g.used,
    rp: g.rp,
    px: g.px,
    indicators: g.indicators,
    iqe: iqe(g.indicators),
    open: g.open,
    success: g.success,
    achievements: g.achievements,
    ledger: g.ledger,
    situation: {
      id: s.id,
      title: s.title,
      stage: s.stage,
      primaryCards: s.primaryCards,
      supportCards: s.supportCards,
      intentions: s.intentions,
      barrier: s.barrier,
      resolvers: s.resolvers,
    },
    event,
    die: r.die,
    guide: r.guide,
    barrierShown: r.barrierShown,
    swapped: r.swapped,
    selected: r.cards,
    intention: r.intention,
    hand: r.hand.map((id) => ({
      ...card(id),
      restriction: event ? restriction(event, card(id)) : null,
    })),
    clues: eligible(g).map((e) => ({
      id: e.id,
      cost: g.known.includes(e.id) ? 0 : e.cost,
      consulted: r.evidence.includes(e.id),
      text: g.known.includes(e.id) ? e.text : null,
    })),
    history: g.history.map((h) => {
      const { pile, ...visible } = h;
      void pile;
      return visible;
    }),
  });
}
export type PublicState = ReturnType<typeof view>;
