import achievements from "../../../docs/jornada-da-experiencia/data/achievements.json";
import affinity from "../../../docs/jornada-da-experiencia/data/affinity.json";
import cards from "../../../docs/jornada-da-experiencia/data/cards.json";
import dimensions from "../../../docs/jornada-da-experiencia/data/dimensions.json";
import events from "../../../docs/jornada-da-experiencia/data/events.json";
import evidence from "../../../docs/jornada-da-experiencia/data/evidence.json";
import intentions from "../../../docs/jornada-da-experiencia/data/intentions.json";
import missions from "../../../docs/jornada-da-experiencia/data/missions.json";
import personas from "../../../docs/jornada-da-experiencia/data/personas.json";
import roles from "../../../docs/jornada-da-experiencia/data/roles.json";
import situations from "../../../docs/jornada-da-experiencia/data/situations.json";
import synergies from "../../../docs/jornada-da-experiencia/data/synergies.json";
import { z } from "zod/v4";
export function requireRule(ok: unknown, reason: string): asserts ok {
  if (!ok) throw new Error(reason);
}
export const axes = ["ACE", "USA", "FUN", "EMO", "VAL"] as const;
const axis = z.enum(axes),
  str = z.string().trim().min(1),
  points = z.int().min(0).max(100);
const unique = (a: string[]) => new Set(a).size === a.length;
const ids = z.array(str).refine(unique);
const titled = z.strictObject({ id: str, title: str });
const affinityRows = [
  "barrier",
  "complexity",
  "disorientation",
  "failure",
  "uncertainty",
  "relevance",
  "continuity",
  "exclusion",
  "communication",
  "effort",
] as const;
const schema = z.strictObject({
  dimensions: z
    .array(z.strictObject({ id: axis, name: str, color: z.string().regex(/^#[\da-f]{6}$/i) }))
    .length(5),
  cards: z
    .array(
      titled.extend({
        cost: z.int().min(1).max(3),
        dimension: axis,
        effects: z.record(axis, z.int().min(-100).max(100)),
        intentions: ids.min(1),
        intervention: str,
        risk: str,
        validationIndicator: str,
        context: z.literal("digital"),
        tags: ids,
      }),
    )
    .length(15),
  missions: z
    .array(
      titled.extend({
        id: z.literal("MIS-01"),
        personas: ids.length(2),
        initialRP: z.literal(24),
        initialDimensions: z.record(axis, points),
        targetIQE: z.literal(75),
        situations: ids.length(6),
        maxRevisits: z.literal(2),
      }),
    )
    .length(1),
  situations: z
    .array(
      titled.extend({
        stage: str,
        primaryCards: ids.min(1).max(6),
        supportCards: ids,
        intentions: ids.min(1),
        evidenceIds: ids.length(3),
        barrier: str.nullable(),
        resolvers: ids,
        event: str,
      }),
    )
    .length(6),
  personas: z
    .array(
      z.strictObject({
        id: str,
        name: str,
        age: z.int().positive().max(130),
        context: str,
        goal: str,
      }),
    )
    .length(2),
  evidence: z
    .array(
      z.strictObject({
        id: str,
        situation: str,
        text: str,
        persona: str.nullable(),
        cost: z.literal(1),
      }),
    )
    .length(18),
  intentions: z.array(titled).length(10),
  roles: z
    .array(
      titled.extend({
        ability: z.enum([
          "freeEvidence",
          "discountOne",
          "swapBefore",
          "swapAfter",
          "previewEvent",
          "revealBarrier",
        ]),
        uses: z.literal(1),
      }),
    )
    .length(6),
  events: z
    .array(
      titled.extend({
        blockedCost: z.int().min(1).max(3).nullable(),
        blockedTags: ids,
        freeEvidence: z.boolean(),
      }),
    )
    .length(5),
  achievements: z
    .array(
      titled.extend({
        metric: z.enum([
          "uniqueEvidence",
          "allBarriersResolved",
          "visited",
          "maxPX",
          "success",
          "resolvedOnRevisit",
        ]),
        minimum: points.min(1),
      }),
    )
    .length(6),
  synergies: z.array(z.strictObject({ cards: ids.length(2), bonus: z.literal(5) })).length(5),
  affinity: z.strictObject({
    dimensions: ids.length(5),
    rows: z.record(z.enum(affinityRows), z.array(z.int().min(1).max(5)).length(5)),
    runtime: z.literal(false),
  }),
});
export function lookup<T extends { id: string }>(list: T[], id: string): T {
  const item = list.find((x) => x.id === id);
  requireRule(item, "Referência inválida " + id);
  return item;
}
export function validate(input: unknown) {
  const d = schema.parse(input);
  const barriers = d.situations.flatMap((s) => (s.barrier ? [s.barrier] : []));
  const all = [
    d.cards,
    d.dimensions,
    d.missions,
    d.situations,
    d.evidence,
    d.roles,
    d.personas,
    d.achievements,
    d.events,
    d.intentions,
  ].flat();
  requireRule(
    unique([...all.map((x) => x.id), ...barriers]) && barriers.length === 3,
    "IDs ou barreiras inválidos",
  );
  requireRule(
    d.affinity.dimensions.join() === axes.join() &&
      d.dimensions.map((x) => x.id).join() === axes.join(),
    "Ordem dimensional",
  );
  const m = d.missions[0]!;
  m.personas.forEach((p) => lookup(d.personas, p));
  m.situations.forEach((id) => lookup(d.situations, id));
  for (const c of d.cards) c.intentions.forEach((i) => lookup(d.intentions, i));
  for (const s of d.situations) {
    lookup(d.events, s.event);
    s.intentions.forEach((i) => lookup(d.intentions, i));
    const pool = [...s.primaryCards, ...s.supportCards];
    pool.forEach((c) => lookup(d.cards, c));
    requireRule(
      unique(pool) &&
        s.resolvers.every((c) => pool.includes(c)) &&
        !!s.barrier === !!s.resolvers.length,
      "Cartas de " + s.id,
    );
    const clues = s.evidenceIds.map((id) => lookup(d.evidence, id));
    requireRule(
      clues.every((e) => e.situation === s.id) &&
        m.personas.every((p) => clues.filter((e) => !e.persona || e.persona === p).length === 2),
      "Evidências de " + s.id,
    );
  }
  for (const e of d.evidence) if (e.persona) lookup(d.personas, e.persona);
  for (const e of d.events)
    requireRule(
      e.blockedTags.every((t) => d.cards.some((c) => c.tags.includes(t))),
      "Tag inválida",
    );
  requireRule(
    unique(d.roles.map((r) => r.ability)) && unique(d.achievements.map((a) => a.metric)),
    "Métrica ou habilidade duplicada",
  );
  requireRule(
    unique(
      d.synergies.map((pair) =>
        pair.cards
          .map((c) => lookup(d.cards, c).id)
          .sort()
          .join(),
      ),
    ),
    "Par duplicado",
  );
  return d;
}
export const catalog = validate({
  achievements,
  affinity,
  cards,
  dimensions,
  events,
  evidence,
  intentions,
  missions,
  personas,
  roles,
  situations,
  synergies,
});
export const mission = catalog.missions[0]!;
export type Dimension = (typeof axes)[number];
export type Indicators = Record<Dimension, number>;
export type Situation = (typeof catalog.situations)[number];
export type Card = (typeof catalog.cards)[number];
export const card = (id: string) => lookup(catalog.cards, id);
