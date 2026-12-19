import { command } from "./commands";
import { modes, start, reduce, type State } from "./engine";
import { mission, catalog, lookup } from "./catalog";
import { iqe } from "./scoring";
export {
  modes,
  type Mode,
  start,
  reduce,
  eligible,
  type State,
  type Action,
  type Setup,
  type Round,
  type Result,
  type Phase,
} from "./engine";
export * from "./view";
export {
  catalog,
  mission,
  axes,
  type Indicators,
  type Dimension,
  type Situation,
  type Card,
} from "./catalog";
export { iqe, meetsGoal, type Plan } from "./scoring";
export const serialize = (g: State) => JSON.stringify(g);
export function restore(raw: string): State | null {
  try {
    const saved: State = JSON.parse(raw);
    if (
      saved.version !== 2 ||
      saved.control ||
      (saved.budget !== modes.Desafio && saved.budget !== modes.Aprendizagem) ||
      !Array.isArray(saved.actions) ||
      !saved.actions.every((a) => command.safeParse(a).success)
    )
      return null;
    const replay = saved.actions.reduce(
      reduce,
      start(saved, saved.budget === modes.Desafio ? "Desafio" : "Aprendizagem"),
    );
    return serialize(replay) === serialize(saved) ? replay : null;
  } catch {
    return null;
  }
}
export function report(g: State) {
  if (g.phase !== "FINISHED") throw new Error("Partida em curso");
  return structuredClone({
    id: g.id,
    budget: g.budget,
    mode:
      g.budget === modes.Desafio
        ? "Desafio"
        : g.budget === modes.Aprendizagem
          ? "Aprendizagem"
          : "Simulação",
    seed: g.seed,
    mission,
    persona: lookup(catalog.personas, g.persona),
    role: g.role,
    visits: g.history.map((h) => ({
      ...h,
      territory: lookup(catalog.situations, h.situation).stage,
    })),
    spent: g.budget - g.rp,
    remaining: g.rp,
    ledger: g.ledger,
    px: g.px,
    initial: mission.initialDimensions,
    final: g.indicators,
    iqe: iqe(g.indicators),
    resolved: g.history.flatMap((h) => h.resolved),
    pending: g.open,
    achievements: g.achievements,
    success: g.success,
    notice:
      "Simulação fictícia. As consequências não representam resultados empíricos de pesquisa com usuários.",
    recommendations: [
      "Observar a matrícula com usuários reais no celular e com leitor de tela. Verificar os indicadores por intervenção.",
      ...new Set(g.history.flatMap((h) => [...h.validateWithUsers, ...h.consequence.hypotheses])),
    ],
  });
}
export type GameReport = ReturnType<typeof report>;
export type Persona = (typeof catalog.personas)[number];
export type Role = (typeof catalog.roles)[number];
export type Ability = Role["ability"];
export type Twist = (typeof catalog.events)[number];
export type Achievement = (typeof catalog.achievements)[number];
export type Evidence = (typeof catalog.evidence)[number];
export type Intention = (typeof catalog.intentions)[number];
export type Synergy = (typeof catalog.synergies)[number];
export type Mission = typeof mission;
export type Score = State["history"][number]["score"];
import { verify } from "./snapshot";
export { seal } from "./snapshot";
export async function resume(raw: string, key: CryptoKey) {
  const verified = await verify(raw, key);
  return verified ? restore(verified) : null;
}
