import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import inclusive from "../../.lovable/content/design-inclusivo.json";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("encaminha o endereço antigo de acessibilidade ao curso editorial", async () => {
    const queryClient = new QueryClient();
    const course = {
      ...inclusive.course,
      units: inclusive.units.map((u) => ({
        ...u,
        lessons: inclusive.lessons.filter((l) => l.unit_id === u.id),
      })),
    };
    queryClient.setQueryData(["public-courses"], [course]);
    const router = createRouter({
      routeTree,
      context: { queryClient },
      history: createMemoryHistory({ initialEntries: ["/cursoacessibilidade"] }),
    });
    await router.load();
    expect(router.state.location.pathname.replace(/\/$/, "")).toBe(
      `/academy/cursos/${inclusive.course.slug}`,
    );
    expect(router.state.matches.at(-1)?.status).toBe("success");
  });

  it.each(["/inexistente-etapa-01", "/__l5e/assets-v1/ausente.png"])(
    "returns not found for %s instead of successful HTML",
    async (path) => {
      const router = createRouter({
        routeTree,
        context: { queryClient: new QueryClient() },
        history: createMemoryHistory({ initialEntries: [path] }),
      });
      await router.load();
      expect(router.state.matches.at(-1)?.status).toBe("notFound");
    },
  );
});
