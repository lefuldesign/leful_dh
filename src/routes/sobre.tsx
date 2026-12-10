import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Sobre.jsx";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre | LeFul" },
      { name: "description", content: "Uma casa de projetos que conecta Design, Tecnologia e Educação, com pesquisa aplicada e acessibilidade." },
      { property: "og:title", content: "Sobre | LeFul" },
      { property: "og:description", content: "Uma casa de projetos que conecta Design, Tecnologia e Educação, com pesquisa aplicada e acessibilidade." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SobrePage,
});

function SobrePage() {
  return <Page />;
}
