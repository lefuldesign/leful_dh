import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Academy/ArtigoWebAgentica.jsx";

export const Route = createFileRoute("/academy/artigowebagentica")({
  head: () => ({
    meta: [
      { title: "Web Agêntica | LeFul" },
      { name: "description", content: "Web Agêntica — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:title", content: "Web Agêntica | LeFul" },
      { property: "og:description", content: "Web Agêntica — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ArtigoPage,
});

function ArtigoPage() {
  return <Page />;
}
