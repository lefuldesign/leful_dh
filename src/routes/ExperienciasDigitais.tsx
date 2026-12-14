import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Servicos/ExperienciasDigitais.jsx";

export const Route = createFileRoute("/ExperienciasDigitais")({
  head: () => ({
    meta: [
      { title: "Experiências Digitais | LeFul" },
      { name: "description", content: "Experiências Digitais — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:title", content: "Experiências Digitais | LeFul" },
      { property: "og:description", content: "Experiências Digitais — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ExperienciasDigitaisRoute,
});

function ExperienciasDigitaisRoute() {
  return <Page />;
}
