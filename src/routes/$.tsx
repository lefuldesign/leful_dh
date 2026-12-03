import { createFileRoute, redirect } from "@tanstack/react-router";

// Unknown paths go home, as on the original site.
export const Route = createFileRoute("/$")({
  beforeLoad: () => {
    throw redirect({ to: "/", replace: true });
  },
});
