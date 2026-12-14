import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Academy/curso-gc/Modulo3GC.jsx";

export const Route = createFileRoute("/modulo3gc")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Módulo 3 — Gestão do Conhecimento | LeFul" },
      { name: "description", content: "Módulo 3 — Gestão do Conhecimento — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:title", content: "Módulo 3 — Gestão do Conhecimento | LeFul" },
      { property: "og:description", content: "Módulo 3 — Gestão do Conhecimento — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Modulo3Page,
});

function Modulo3Page() {
  return <Page />;
}
