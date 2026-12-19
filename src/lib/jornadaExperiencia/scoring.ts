import { conditions, integration, restriction } from "./context";
import { axes, card, catalog, lookup, mission, type Situation, type Indicators } from "./catalog";
export const iqe = (v: Indicators) => axes.reduce((n, k) => n + v[k], 0) / 5;
export const meetsGoal = (visited: number, v: Indicators, open: string[]) =>
  visited === mission.situations.length && iqe(v) >= mission.targetIQE && !open.length;
export interface Plan {
  cards: string[];
  intention: string;
}
export function evaluate(
  s: Situation,
  plan: Plan,
  evidence: string[],
  prior: string[],
  before: Indicators,
  open: string[],
  seed = 1,
  control = false,
  discount: string | null = null,
) {
  const event = conditions(s, seed, control);
  const blocked: string[] = [],
    repeated: string[] = [],
    inadequate: string[] = [],
    effective: string[] = [];
  let cost = 0;
  for (const id of plan.cards) {
    const c = card(id);
    if (restriction(event, c)) {
      blocked.push(id);
      continue;
    }
    cost += c.cost - Number(discount === id);
    if (prior.includes(id)) repeated.push(id);
    else if (![...s.primaryCards, ...s.supportCards].includes(id)) inadequate.push(id);
    else effective.push(id);
  }
  const has = (id: string) => effective.includes(id);
  const main = plan.cards[0] ?? "";
  const primary = has(main) && s.primaryCards.includes(main);
  const dimensions = [...new Set(effective.map((id) => card(id).dimension))];
  const pairs = catalog.synergies.filter((p) => p.cards.every(has)).map((p) => p.cards);
  const supports = plan.cards.slice(1).filter(has);
  const C = main || !control ? 10 * Math.min(2, new Set(evidence).size) : 0;
  const I =
    has(main) &&
    s.intentions.includes(plan.intention) &&
    card(main).intentions.includes(plan.intention)
      ? 20
      : 0;
  const P = Math.min(25, (primary ? 15 : 0) + 5 * supports.length);
  const detail = integration(s, evidence, effective, prior, I === 20);
  const S = control
    ? Math.min(20, 5 * (dimensions.length + pairs.length))
    : detail.complement + detail.coverage + detail.mitigation;
  const R = primary && !blocked.length ? 15 : 0;
  const resolved =
    s.barrier &&
    open.includes(s.barrier) &&
    I === 20 &&
    s.resolvers.some(has) &&
    (s.barrier !== "B-06" || has("FUN-14"))
      ? [s.barrier]
      : [];
  const after = { ...before };
  for (const id of effective) for (const k of axes) after[k] += card(id).effects[k];
  const tradeoffs: string[] = [];
  if (
    s.id === "MIS-01-S04" &&
    has("USA-04") &&
    !has("USA-06") &&
    (control || !prior.includes("USA-06"))
  ) {
    after.FUN -= 5;
    tradeoffs.push("FUN −5 por risco de eliminar requisito essencial");
  }
  if (has("FUN-02") && !has("EMO-03") && (control || !prior.includes("EMO-03"))) {
    after.EMO -= 3;
    tradeoffs.push("EMO −3 por incerteza sobre retenção");
  }
  const delta = { ...before };
  for (const k of axes) {
    after[k] = Math.min(100, Math.max(0, after[k]));
    delta[k] = after[k] - before[k];
  }
  const validateWithUsers = effective.map((id) => card(id).validationIndicator);
  const charges = plan.cards.map((id) => {
    const c = card(id),
      reason = restriction(event, c);
    const status = reason
      ? "bloqueada"
      : repeated.includes(id)
        ? "redundante"
        : inadequate.includes(id)
          ? "inadequada"
          : detail.pairs.some((p) => p.includes(id))
            ? "complementar"
            : "pertinente";
    return {
      id,
      status,
      paid: reason ? 0 : c.cost - Number(discount === id),
      reason:
        reason ??
        (status === "redundante"
          ? "Melhoria já contabilizada"
          : status === "inadequada"
            ? "Fora do contexto, aplicada sem benefício"
            : c.intervention),
      effects: has(id) ? c.effects : null,
    };
  });
  const pending = open.filter((b) => !resolved.includes(b));
  const consequence = {
    improved: axes.filter((k) => delta[k] > 0),
    worsened: axes.filter((k) => delta[k] < 0),
    unchanged: axes.filter((k) => !delta[k]),
    pending,
    difficulties: [
      ...(!effective.length ? [s.title] : []),
      ...detail.observations.filter((o) => !o.matches.length).map((o) => o.text),
      ...tradeoffs,
    ],
    hypotheses: detail.observations.map(
      (o) => "Verificar em teste de matrícula se a dificuldade persiste: " + o.text,
    ),
  };
  const explanation = [
    ["Efetivas", effective],
    ["Bloqueadas", blocked],
    ["Inadequadas", inadequate],
    ["Repetidas", repeated],
    ["Riscos", tradeoffs],
    ["Resolvidas", resolved],
    ["Validar", validateWithUsers],
  ]
    .map(([key, list]) => key + " — " + ((list as string[]).join(", ") || "nenhuma"))
    .join(". ");
  return {
    blocked,
    repeated,
    inadequate,
    effective,
    cost,
    score: { C, I, P, S, R },
    px: C + I + P + S + R,
    primary,
    supports,
    dimensions,
    pairs: control ? pairs : detail.pairs,
    detail,
    charges,
    consequence,
    resolved,
    after,
    delta,
    iqe: iqe(after),
    tradeoffs,
    validateWithUsers,
    explanation,
  };
}
