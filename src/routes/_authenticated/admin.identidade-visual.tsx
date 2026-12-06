import { createFileRoute } from "@tanstack/react-router";

import IdentityManual from "@/components/admin/IdentityManual";

export const Route = createFileRoute("/_authenticated/admin/identidade-visual")({
  head: () => ({
    meta: [
      { title: "Identidade Visual | Administração LeFul" },
      { name: "description", content: "Manual restrito de aplicação do logotipo, cores, tipografia e grafismos da marca LeFul." },
      { property: "og:title", content: "Identidade Visual | Administração LeFul" },
      { property: "og:description", content: "Manual restrito de aplicação do logotipo, cores, tipografia e grafismos da marca LeFul." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: IdentityManual,
});
