import { simulate, strategies } from "./simulation";
import { mission } from "./catalog";

// One record per game. Paired perturbation uses the same seed and policy.
for (const control of [true, false])
  for (const budget of control ? [24] : [24, 26, 28, 30])
    for (const persona of mission.personas)
      for (const strategy of strategies)
        for (let seed = 1; seed <= 100; seed++) {
          const run = (error: boolean) => simulate(persona, seed, strategy, budget, control, error);
          const g = run(false),
            recovery = run(true);
          const v = g.visits;
          console.log(
            JSON.stringify({
              control,
              budget,
              persona,
              strategy,
              seed,
              win: g.success,
              px: g.px,
              iqe: g.iqe,
              left: g.remaining,
              resolved: g.resolved,
              clues: v.flatMap((h) => h.evidence).length,
              passes: v.filter((h) => h.passed).length,
              revisits: v.length - 6,
              adapted: v.filter((h) => h.adapted).length,
              selected: v.flatMap((h) => h.cards),
              active: v.flatMap((h) => h.effective),
              environment: v[4]!.environment?.id ?? "pass",
              local: v[4]!.environment?.local,
              operational: v[4]!.environment?.operational,
              route: v.map((h) => h.effective),
              intentions: v.map((h) => h.intention),
              errorCard: recovery.visits[1]!.inadequate[0],
              repaired: recovery.resolved.includes("B-02"),
              recovered: recovery.success,
            }),
          );
        }
