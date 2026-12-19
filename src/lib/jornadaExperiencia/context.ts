import { catalog, lookup, type Situation, type Card } from "./catalog";
import { next } from "./deck";

export type Conditions = {
  id: string;
  title: string;
  local: boolean;
  operational: boolean;
  description: string;
};
export function conditions(s: Situation, seed: number, control = false): Conditions {
  const { id, title } = lookup(catalog.events, s.event);
  if (id !== "EVT-03" || control)
    return { id, title, local: id !== "EVT-03", operational: id !== "EVT-03", description: title };
  // Separate stream. Revisiting cannot reroll the technical environment.
  const stream = { seed, rng: seed, draws: 0 };
  for (let i = 0; i < 5; i++) next(stream);
  const variant = next(stream) % 3;
  if (variant === 1)
    return {
      id: "EVT-30",
      title: "Estabilidade",
      local: true,
      operational: true,
      description: "A sessão e o tratamento de falhas podem ser ajustados sem restrição adicional.",
    };
  if (variant === 2)
    return {
      id: "EVT-03-R",
      title: "Recurso técnico complementar disponível",
      local: true,
      operational: true,
      description: "Há suporte para restauração de sessão e repetição segura do envio.",
    };
  return {
    id,
    title,
    local: !!(next(stream) & 1),
    operational: !!(next(stream) & 1),
    description:
      "A organização não autoriza alterações na infraestrutura central durante esta etapa. A equipe poderá implementar intervenções na camada de interação, mecanismos locais de recuperação e soluções de contingência compatíveis com os recursos existentes.",
  };
}
export function restriction(event: Conditions, c: Card) {
  if (event.id === "EVT-03") {
    if (c.id === "FUN-02" && !event.local) return "Sem mecanismo local de continuidade";
    if (c.id === "FUN-03" && !event.operational)
      return "Sem tratamento viável de falhas e repetição do envio";
    return null;
  }
  if (event.id === "EVT-03-R") return null;
  const e = lookup(catalog.events, event.id);
  return c.cost === e.blockedCost || c.tags.some((t) => e.blockedTags.includes(t))
    ? "Restrição de " + event.title
    : null;
}
// Each entry follows the actual observation, including shared needs.
const needs: Record<string, string[]> = {
  "S01-E1": ["VAL-10"],
  "S01-E2": ["ACE-06", "VAL-03"],
  "S01-E3": ["VAL-10"],
  "S02-E1": ["ACE-01", "ACE-05"],
  "S02-E2": ["USA-07", "ACE-01"],
  "S02-E3": ["ACE-05"],
  "S03-E1": ["EMO-03", "VAL-03"],
  "S03-E2": ["EMO-03"],
  "S03-E3": ["ACE-05"],
  "S04-E1": ["USA-04", "USA-06", "USA-07"],
  "S04-E2": ["USA-04"],
  "S04-E3": ["ACE-05", "USA-07"],
  "S05-E1": ["FUN-02", "USA-07"],
  "S05-E2": ["FUN-02", "FUN-03"],
  "S05-E3": ["FUN-02", "USA-07"],
  "S06-E1": ["FUN-14"],
  "S06-E2": ["FUN-14", "EMO-14"],
  "S06-E3": ["ACE-05"],
};
export function integration(
  s: Situation,
  ids: string[],
  effective: string[],
  prior: string[],
  coherent: boolean,
) {
  const has = (c: string) => effective.includes(c);
  const pairs = catalog.synergies.filter((p) => p.cards.every(has)).map((p) => p.cards);
  const risks = [
    ["USA-04", "USA-06"],
    ["FUN-02", "EMO-03"],
  ];
  const mitigated = risks.filter(
    ([risk, guard]) => guard && risk && has(guard) && (has(risk) || prior.includes(risk)),
  );
  if (s.id.endsWith("S04") && has("USA-04") && has("USA-06")) pairs.push(["USA-04", "USA-06"]);
  const observations = ids.map((id) => {
    const clue = lookup(catalog.evidence, id);
    const matches = needs[id.slice(-6)]!.filter((c) => has(c) || prior.includes(c));
    return { id, text: clue.text, matches, newCoverage: matches.some(has) };
  });
  const complement = coherent && pairs.length ? 10 : 0;
  const coverage = coherent && observations.some((o) => o.newCoverage) ? 5 : 0;
  const mitigation = coherent && mitigated.length ? 5 : 0;
  return { pairs, observations, complement, coverage, mitigation, mitigated };
}
