import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Academy/curso-gc/Modulo4GC.jsx";

export const Route = createFileRoute("/modulo4gc")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Módulo 4 — Gestão do Conhecimento | LeFul" },
      { name: "description", content: "Módulo 4 — Gestão do Conhecimento — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:title", content: "Módulo 4 — Gestão do Conhecimento | LeFul" },
      { property: "og:description", content: "Módulo 4 — Gestão do Conhecimento — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Modulo4Page,
});

function Modulo4Page() {
  return <Page />;
}
