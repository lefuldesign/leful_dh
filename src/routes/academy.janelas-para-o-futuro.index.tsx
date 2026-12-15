import { createFileRoute, redirect } from "@tanstack/react-router";

// Endereço antigo do curso: encaminha de forma permanente à página gerada pelo painel.
export const Route = createFileRoute("/academy/janelas-para-o-futuro/")({
  beforeLoad: () => {
    throw redirect({ to: "/academy/cursos/$curso", params: { curso: "janelas-para-o-futuro" }, statusCode: 301 });
  },
});
