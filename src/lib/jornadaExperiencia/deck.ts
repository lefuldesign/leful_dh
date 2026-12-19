import { catalog, type Situation } from "./catalog";
export interface Random {
  seed: number;
  rng: number;
  draws: number;
}
// Mutate only the reducer's private draft.
export function next(r: Random) {
  let x = r.rng;
  x ^= x << 13;
  x ^= x >>> 17;
  x ^= x << 5;
  r.draws++;
  return (r.rng = x >>> 0);
}
export function deal(s: Situation, r: Random) {
  const hand = [...s.primaryCards, ...s.supportCards].slice(0, 6);
  const pile = catalog.cards.map((c) => c.id).filter((id) => !hand.includes(id));
  for (let i = pile.length - 1; i > 0; i--) {
    const j = next(r) % (i + 1);
    [pile[i], pile[j]] = [pile[j]!, pile[i]!];
  }
  hand.push(...pile.splice(0, 6 - hand.length));
  return { hand, pile, discard: [] as string[] };
}
