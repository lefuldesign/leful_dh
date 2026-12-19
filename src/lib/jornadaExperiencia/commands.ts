import { z } from "zod/v4";
const id = z.string().min(1);
export const command = z.union([
  z.strictObject({
    type: z.enum(["roll", "strategy", "twist", "pass", "read", "advance", "finish"]),
  }),
  z.strictObject({ type: z.enum(["investigate", "swap", "revisit"]), id }),
  z.strictObject({
    type: z.literal("plan"),
    plan: z.strictObject({ intention: id, cards: z.array(id).min(1).max(3) }),
  }),
  z.strictObject({
    type: z.literal("draft"),
    plan: z.strictObject({ intention: z.string(), cards: z.array(id).max(3) }),
  }),
  z.strictObject({ type: z.literal("ability"), id: id.optional() }),
  z.strictObject({ type: z.literal("confirm"), discount: id.optional() }),
]);
