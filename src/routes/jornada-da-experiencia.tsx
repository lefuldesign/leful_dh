import { createFileRoute } from "@tanstack/react-router";
import { ExperienceGame } from "@/components/jornadaExperiencia/ExperienceGame";
export const Route = createFileRoute("/jornada-da-experiencia")({
  head: () => ({ meta: [{ title: "Jornada da Experiência | LeFul Design House" }] }),
  component: ExperienceGame,
});
