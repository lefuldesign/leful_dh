import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/AgendamentoConfirmado.jsx";

export const Route = createFileRoute("/agendamento-confirmado")({
  head: () => ({
    meta: [
      { title: "Agendamento confirmado | LeFul" },
      { name: "description", content: "Agendamento confirmado — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:title", content: "Agendamento confirmado | LeFul" },
      { property: "og:description", content: "Agendamento confirmado — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ConfirmadoPage,
});

function ConfirmadoPage() {
  return <Page />;
}
