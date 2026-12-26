import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/cursoacessibilidade")({
  beforeLoad: () => {
    throw redirect({
      to: "/academy/cursos/$curso",
      params: { curso: "design-inclusivo-e-experiencia-do-usuario" },
      statusCode: 301,
    });
  },
});
