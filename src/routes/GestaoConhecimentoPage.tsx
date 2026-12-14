import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Servicos/GestaoConhecimentoPage.jsx";

export const Route = createFileRoute("/GestaoConhecimentoPage")({
  head: () => ({
    meta: [
      { title: "Gestão do Conhecimento | LeFul" },
      { name: "description", content: "Gestão do Conhecimento — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:title", content: "Gestão do Conhecimento | LeFul" },
      { property: "og:description", content: "Gestão do Conhecimento — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GestaoConhecimentoPageRoute,
});

function GestaoConhecimentoPageRoute() {
  return <Page />;
}
