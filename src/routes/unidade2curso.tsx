import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Academy/curso-acessibilidade/Unidade2Curso.jsx";

export const Route = createFileRoute("/unidade2curso")({
  head: () => ({
    meta: [
      { title: "Unidade 2 — Curso de Acessibilidade | LeFul" },
      { name: "description", content: "Unidade 2 — Curso de Acessibilidade — LeFul: design, acessibilidade e gestão do conhecimento." },
      { property: "og:title", content: "Unidade 2 — Curso de Acessibilidade | LeFul" },
      { property: "og:description", content: "Unidade 2 — Curso de Acessibilidade — LeFul: design, acessibilidade e gestão do conhecimento." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Unidade2Page,
});

function Unidade2Page() {
  return <Page />;
}
