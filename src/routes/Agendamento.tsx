import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Agendamento.jsx";

export const Route = createFileRoute("/Agendamento")({
  head: () => ({
    meta: [
      { title: "Agendamento | LeFul" },
      { name: "description", content: "Agendamento — LeFul: design, acessibilidade e gestão do conhecimento." },
      { property: "og:title", content: "Agendamento | LeFul" },
      { property: "og:description", content: "Agendamento — LeFul: design, acessibilidade e gestão do conhecimento." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AgendamentoPage,
});

function AgendamentoPage() {
  return <Page />;
}
