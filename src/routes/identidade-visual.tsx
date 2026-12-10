import { createFileRoute } from "@tanstack/react-router";
import IdentityManual from "@/components/admin/IdentityManual";

export const Route = createFileRoute("/identidade-visual")({
  head: () => ({
    meta: [
      { title: "Identidade Visual | LeFul Design House" },
      { name: "description", content: "Conheça a marca LeFul, suas cores, tipografia, grafismos e orientações de aplicação em Design, Tecnologia e Educação." },
      { property: "og:title", content: "Identidade Visual | LeFul Design House" },
      { property: "og:description", content: "A identidade da casa de projetos que integra Design, Tecnologia e Educação." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: IdentityPage,
});

function IdentityPage() {
  return <IdentityManual publicView />;
}