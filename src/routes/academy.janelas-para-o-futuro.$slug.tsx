import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/academy/janelas-para-o-futuro/$slug")({
  beforeLoad: ({ params }) => {
    throw redirect({ to: "/academy/cursos/$curso/$unidade", params: { curso: "janelas-para-o-futuro", unidade: params.slug }, statusCode: 301 });
  },
});
