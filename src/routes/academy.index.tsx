import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Academy.jsx";

export const Route = createFileRoute("/academy/")({
  head: () => ({
    meta: [
      { title: "Academy | LeFul" },
      { name: "description", content: "Academy — LeFul: design, acessibilidade e gestão do conhecimento." },
      { property: "og:title", content: "Academy | LeFul" },
      { property: "og:description", content: "Academy — LeFul: design, acessibilidade e gestão do conhecimento." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AcademyPage,
});

function AcademyPage() {
  return <Page />;
}
