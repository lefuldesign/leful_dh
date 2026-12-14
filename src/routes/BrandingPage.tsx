import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Servicos/BrandingPage.jsx";

export const Route = createFileRoute("/BrandingPage")({
  head: () => ({
    meta: [
      { title: "Branding | LeFul" },
      { name: "description", content: "Branding — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:title", content: "Branding | LeFul" },
      { property: "og:description", content: "Branding — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BrandingPageRoute,
});

function BrandingPageRoute() {
  return <Page />;
}
