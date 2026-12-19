import { start, reduce, report, type Action } from "./index";

// Feasibility witnesses with a known environment. Never included in population estimates.
export const routes = [
  {
    seed: 14,
    steps: [
      "03 ACE-06 VAL-10",
      "01 ACE-01",
      "03 ACE-06 EMO-03",
      "02 USA-04 USA-06",
      "08 USA-07",
      "10 FUN-14 EMO-14",
    ],
  },
  {
    seed: 11,
    steps: [
      "07 VAL-10 VAL-03",
      "04 ACE-05",
      "03 ACE-06 ACE-05",
      "08 USA-06",
      "05 FUN-02 EMO-03",
      "05 FUN-14 VAL-10",
    ],
  },
  {
    seed: 7,
    steps: [
      "03 EMO-03 ACE-06",
      "01 ACE-05 ACE-01",
      "03 EMO-03",
      "08 USA-07 ACE-06",
      "06 FUN-03 USA-07",
      "10 FUN-14",
    ],
  },
];
export function witness(persona: string, route: (typeof routes)[number], repair = false) {
  let g = start({ persona, id: "referencia", role: "PAP-02", seed: route.seed });
  const act = (a: Action) => {
    g = reduce(g, a);
  };
  route.steps.forEach((step, i) => {
    const [intent, ...cards] = step.split(" ");
    act({ type: "roll" });
    if (i === 1 || i === 4)
      act({ type: "investigate", id: g.round.situation + (persona === "PER-01" ? "-E2" : "-E3") });
    act({ type: "strategy" });
    if (repair && i === 1) cards.splice(0, cards.length, g.round.hand[5]!);
    act({ type: "plan", plan: { intention: "INT-" + intent, cards } });
    act({ type: "twist" });
    act(i === 1 && !repair ? { type: "confirm", discount: cards[0]! } : { type: "confirm" });
    act({ type: "read" });
    if (i < 5) act({ type: "advance" });
  });
  if (repair) {
    act({ type: "revisit", id: "MIS-01-S02" });
    act({ type: "roll" });
    act({ type: "strategy" });
    act({ type: "plan", plan: { intention: "INT-01", cards: ["ACE-01"] } });
    act({ type: "twist" });
    act({ type: "confirm", discount: "ACE-01" });
    act({ type: "read" });
  }
  act({ type: "finish" });
  return report(g);
}
