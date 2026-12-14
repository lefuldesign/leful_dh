import { createFileRoute } from "@tanstack/react-router";
import { JanelasLanding } from "@/legacy/course/JanelasCurso";

const desc = "Curso de extensão de 40 horas sobre acessibilidade digital e tecnologias para inclusão, baseado no livro de Renan Binda e Vania Ulbricht.";
export const Route = createFileRoute("/academy/janelas-para-o-futuro/")({
  head: () => ({
    meta: [
      { title: "Janelas para o Futuro | LeFul Academy" },
      { name: "description", content: desc },
      { property: "og:title", content: "Janelas para o Futuro | LeFul Academy" },
      { property: "og:description", content: desc },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: JanelasLanding,
});
