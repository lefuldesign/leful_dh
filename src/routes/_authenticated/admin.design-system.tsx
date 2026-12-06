import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/DesignSystem.jsx";

export const Route = createFileRoute("/_authenticated/admin/design-system")({
  head: () => ({
    meta: [
      { title: "Design System | Administração LeFul" },
      { name: "description", content: "Manual restrito de cores, tipografia, componentes e grafismos acessíveis da LeFul." },
      { property: "og:title", content: "Design System | Administração LeFul" },
      { property: "og:description", content: "Manual restrito de cores, tipografia, componentes e grafismos acessíveis da LeFul." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: DesignSystemPage,
});

function DesignSystemPage() {
  return <Page />;
}
