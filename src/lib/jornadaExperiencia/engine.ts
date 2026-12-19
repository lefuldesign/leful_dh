import { conditions } from "./context";
import { catalog, axes, lookup, mission, requireRule as check, type Indicators } from "./catalog";
import { deal, next, type Random } from "./deck";
import { evaluate, meetsGoal, type Plan } from "./scoring";
export type Phase =
  "SITUATION" | "INVESTIGATION" | "STRATEGY" | "TWIST" | "CONSEQUENCE" | "CONQUEST" | "FINISHED";
export type Action =
  | { type: "roll" | "strategy" | "twist" | "pass" | "read" | "advance" | "finish" }
  | { type: "investigate" | "swap" | "revisit"; id: string }
  | { type: "plan" | "draft"; plan: Plan }
  | { type: "ability"; id?: string }
  | { type: "confirm"; discount?: string };
export interface Setup {
  id: string;
  persona: string;
  role: string;
  seed: number;
}
export interface Round extends Plan, ReturnType<typeof deal> {
  situation: string;
  die: number;
  guide: string;
  evidence: string[];
  original: Plan | null;
  event: string | null;
  barrierShown: string | null;
  swapped: boolean;
  startRP: number;
}
export type Result = Round &
  ReturnType<typeof evaluate> & {
    remaining: number;
    environment: ReturnType<typeof conditions> | null;
    spent: number;
    revisit: boolean;
    adapted: boolean;
    passed: boolean;
    discount: string | null;
  };
export interface State extends Setup, Random {
  version: 2;
  control: boolean;
  budget: number;
  mission: string;
  phase: Phase;
  rp: number;
  indicators: Indicators;
  open: string[];
  known: string[];
  used: boolean;
  round: Round;
  history: Result[];
  actions: Action[];
  ledger: { action: number; reason: string; change: number; balance: number }[];
  px: number;
  achievements: string[];
  success: boolean;
}
const situation = (id: string) => lookup(catalog.situations, id);
function begin(id: string, r: Random, startRP: number): Round {
  return {
    ...deal(situation(id), r),
    situation: id,
    die: 0,
    guide: "",
    evidence: [],
    cards: [],
    intention: "",
    original: null,
    event: null,
    barrierShown: null,
    swapped: false,
    startRP,
  };
}
export const modes = { Desafio: mission.initialRP, Aprendizagem: 28 } as const;
export type Mode = keyof typeof modes;
export function start(setup: Setup, mode: Mode = "Desafio") {
  check(Object.prototype.hasOwnProperty.call(modes, mode), "Modo inválido");
  return experiment(setup, modes[mode], false);
}
export function experiment(
  { id, persona, role, seed }: Setup,
  rp: number,
  control: boolean,
): State {
  check([24, 26, 28, 30].includes(rp) && (!control || rp === 24), "Orçamento inválido");
  check(
    typeof id === "string" && id.trim() && Number.isInteger(seed) && seed > 0 && seed <= 0xffffffff,
    "Identificação ou seed inválida",
  );
  check(mission.personas.includes(persona), "Persona inválida");
  lookup(catalog.roles, role);
  const random = { seed, rng: seed, draws: 0 };

  const round = begin(mission.situations[0]!, random, rp);
  return {
    version: 2,
    control,
    budget: rp,
    id,
    mission: mission.id,
    persona,
    role,
    ...random,
    round,
    phase: "SITUATION",
    rp,
    indicators: { ...mission.initialDimensions },
    open: catalog.situations.flatMap((s) => (s.barrier ? [s.barrier] : [])),
    known: [],
    used: false,
    history: [],
    actions: [],
    ledger: [{ action: 0, reason: "Orçamento", change: rp, balance: rp }],
    px: 0,
    achievements: [],
    success: false,
  };
}
export function eligible(g: State) {
  return situation(g.round.situation)
    .evidenceIds.map((id) => lookup(catalog.evidence, id))
    .filter((e) => !e.persona || e.persona === g.persona);
}
function progress(g: State) {
  const best = new Map<string, number>();
  for (const h of g.history)
    best.set(h.situation, g.control ? Math.max(best.get(h.situation) ?? 0, h.px) : h.px);
  g.px = [...best.values()].reduce((a, b) => a + b, 0);
  g.success = g.phase === "FINISHED" && meetsGoal(best.size, g.indicators, g.open);
  const metrics = {
    uniqueEvidence: g.known.length,
    allBarriersResolved: Number(!g.open.length),
    visited: best.size,
    maxPX: Math.max(0, ...g.history.map((h) => h.px)),
    success: Number(g.success),
    resolvedOnRevisit: Number(g.history.some((h) => h.revisit && h.resolved.length)),
  };
  g.achievements = catalog.achievements
    .filter((a) => metrics[a.metric] >= a.minimum)
    .map((a) => a.id);
}
export function reduce(state: State, action: Action): State {
  // Copy active data only. Completed rounds and ledger entries are append-only.
  const r = structuredClone(state.round);
  const g: State = {
    ...state,
    round: r,
    known: [...state.known],
    actions: [...state.actions, structuredClone(action)],
    ledger: [...state.ledger],
  };
  const s = situation(r.situation),
    ability = lookup(catalog.roles, g.role).ability;
  const phase = (...allowed: Phase[]) => check(allowed.includes(state.phase), "Ação fora de fase");
  function pay(n: number, reason: string) {
    check(n >= 0 && n <= g.rp, "RP insuficiente");
    g.rp -= n;
    g.ledger.push({ action: g.actions.length, reason, change: -n, balance: g.rp });
  }
  function reveal(id: string, free: boolean) {
    const clue = lookup(eligible(g), id);
    if (r.evidence.includes(id)) return;
    check(r.evidence.length < 2, "Limite de evidências");
    if (!g.known.includes(id)) {
      if (!free) pay(clue.cost, id);
      g.known.push(id);
    }
    r.evidence.push(id);
  }
  const unseen = () => eligible(g).find((e) => !g.known.includes(e.id));
  function swap(id: string) {
    const i = r.hand.indexOf(id);
    check(i >= 0 && r.pile.length, "Troca inválida");
    r.discard.push(id);
    r.hand[i] = r.pile.shift()!;
    r.cards = r.cards.filter((c) => c !== id);
  }
  switch (action.type) {
    case "roll":
      phase("SITUATION");
      r.die = (next(g) % 6) + 1;
      r.guide = axes[r.die - 1] ?? "livre";
      g.phase = "INVESTIGATION";
      break;
    case "investigate":
      phase("INVESTIGATION");
      reveal(action.id, false);
      break;
    case "strategy":
      phase("INVESTIGATION");
      g.phase = "STRATEGY";
      break;
    case "draft":
    case "plan": {
      phase("STRATEGY", "TWIST");
      const { cards, intention } = action.plan;
      if (action.type === "plan" || intention !== "") lookup(catalog.intentions, intention);
      check(
        Array.isArray(cards) &&
          (action.type === "draft" || cards.length >= 1) &&
          cards.length <= 3 &&
          new Set(cards).size === cards.length &&
          cards.every((c) => r.hand.includes(c)),
        "Seleção inválida",
      );
      r.cards = [...cards];
      r.intention = intention;
      break;
    }
    case "ability": {
      check(!g.used, "Habilidade já usada");
      switch (ability) {
        case "freeEvidence": {
          phase("INVESTIGATION");
          const clue = unseen();
          check(clue, "Sem evidência");
          reveal(clue.id, true);
          break;
        }
        case "discountOne":
          throw new Error("Escolha o desconto na confirmação");
        case "previewEvent":
          phase("INVESTIGATION", "STRATEGY");
          r.event = conditions(s, g.seed, g.control).id;
          break;
        case "revealBarrier":
          phase("INVESTIGATION", "STRATEGY");
          check(s.barrier, "Sem barreira");
          r.barrierShown = g.open.includes(s.barrier) ? s.barrier : "resolvida";
          break;
        case "swapBefore":
          phase("STRATEGY");
          swap(action.id ?? "");
          break;
        case "swapAfter":
          phase("TWIST");
          check(r.swapped, "Use primeiro a troca normal");
          swap(action.id ?? "");
          break;
      }
      g.used = true;
      break;
    }
    case "twist": {
      phase("STRATEGY");
      check(r.cards.length && r.intention, "Defina estratégia");
      r.original = { cards: [...r.cards], intention: r.intention };
      r.event = conditions(s, g.seed, g.control).id;
      const clue = unseen();
      if (lookup(catalog.events, s.event).freeEvidence && clue && r.evidence.length < 2)
        reveal(clue.id, true);
      g.phase = "TWIST";
      break;
    }
    case "swap":
      phase("TWIST");
      check(!r.swapped, "Troca já usada");
      swap(action.id);
      r.swapped = true;
      break;
    case "pass":
    case "confirm": {
      const passed = action.type === "pass";
      if (passed) {
        phase("STRATEGY", "TWIST");
        r.cards = [];
        r.intention = "";
      } else {
        phase("TWIST");
        check(r.cards.length && r.intention, "Selecione uma carta e uma intenção");
      }
      const prior = g.history.filter((h) => h.situation === s.id).flatMap((h) => h.effective);

      const discount = action.type === "confirm" ? (action.discount ?? null) : null;
      const result = evaluate(
        s,
        r,
        r.evidence,
        prior,
        g.indicators,
        g.open,
        g.seed,
        g.control,
        discount,
      );
      if (discount !== null) {
        check(
          !g.used && ability === "discountOne" && result.effective.includes(discount),
          "Desconto inválido",
        );

        g.used = true;
      }
      if (!passed) pay(result.cost, "Intervenções " + s.id);
      g.indicators = result.after;
      g.open = g.open.filter((b) => !result.resolved.includes(b));
      const adapted =
        !!r.original &&
        !passed &&
        (r.original.intention !== r.intention || r.original.cards.join() !== r.cards.join());
      g.history = [
        ...state.history,
        {
          ...r,
          ...result,
          discount,
          adapted,
          passed,
          remaining: g.rp,
          environment: r.event ? conditions(s, g.seed, g.control) : null,
          spent: r.startRP - g.rp,
          revisit: g.history.length >= mission.situations.length,
        },
      ];
      g.phase = "CONSEQUENCE";
      progress(g);
      break;
    }
    case "read":
      phase("CONSEQUENCE");
      g.phase = "CONQUEST";
      break;
    case "advance":
    case "revisit":
    case "finish": {
      phase("CONQUEST");
      const index = g.history.length,
        normal = mission.situations[index];
      if (action.type === "finish") {
        check(!normal, "Jornada incompleta");
        g.phase = "FINISHED";
        progress(g);
        break;
      }
      const startRP = g.rp;
      if (action.type === "revisit") {
        check(
          !normal &&
            index < mission.situations.length + mission.maxRevisits &&
            g.history.some((h) => h.situation === action.id),
          "Revisita inválida",
        );
        pay(1, "Revisita");
        g.round = begin(action.id, g, startRP);
      } else {
        check(normal, "Escolha terminar ou revisitar");
        g.round = begin(normal, g, startRP);
      }
      g.phase = "SITUATION";
      break;
    }
    default:
      throw new Error("Ação desconhecida");
  }
  return g;
}
