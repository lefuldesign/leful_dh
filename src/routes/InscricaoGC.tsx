import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Academy/curso-gc/InscricaoGC.jsx";

export const Route = createFileRoute("/InscricaoGC")({
  head: () => ({
    meta: [
      { title: "Inscrição — Curso GC | LeFul" },
      { name: "description", content: "Inscrição — Curso GC — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:title", content: "Inscrição — Curso GC | LeFul" },
      { property: "og:description", content: "Inscrição — Curso GC — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: InscricaoPage,
});

function InscricaoPage() {
  return <Page />;
}
