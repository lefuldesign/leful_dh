import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Academy/CursoGC.jsx";

const title = "Gestão do Conhecimento no Setor Público | LeFul Academy";
const description = "Curso de extensão em 9 módulos sobre Gestão do Conhecimento aplicada ao setor público: valor público, compartilhamento e competências organizacionais.";

export const Route = createFileRoute("/academy/gestao-do-conhecimento")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GestaoConhecimentoCurso,
});

function GestaoConhecimentoCurso() {
  return <Page />;
}
