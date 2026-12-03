import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/DesignSystem.jsx";

export const Route = createFileRoute("/design-system")({
  head: () => ({
    meta: [
      { title: "Design System | LeFul" },
      { name: "description", content: "Cores, tipografia e componentes acessíveis do Design System da LeFul." },
      { property: "og:title", content: "Design System | LeFul" },
      { property: "og:description", content: "Cores, tipografia e componentes acessíveis do Design System da LeFul." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DesignSystemPage,
});

function DesignSystemPage() {
  return <Page />;
}
