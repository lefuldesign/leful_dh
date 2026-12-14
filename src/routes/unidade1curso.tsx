import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Academy/curso-acessibilidade/Unidade1Curso.jsx";

export const Route = createFileRoute("/unidade1curso")({
  head: () => ({
    meta: [
      { title: "Unidade 1 — Curso de Acessibilidade | LeFul" },
      { name: "description", content: "Unidade 1 — Curso de Acessibilidade — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:title", content: "Unidade 1 — Curso de Acessibilidade | LeFul" },
      { property: "og:description", content: "Unidade 1 — Curso de Acessibilidade — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Unidade1Page,
});

function Unidade1Page() {
  return <Page />;
}
