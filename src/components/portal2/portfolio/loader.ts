import type { QueryClient } from "@tanstack/react-query";
import { notFound } from "@tanstack/react-router";
import { publicContentOptions } from "@/lib/content.functions";
import { projectsFrom } from "./catalog";
export const options = publicContentOptions("projetos");
export async function loadProject(client: QueryClient, id: string) {
  const entries = projectsFrom(await client.ensureQueryData(options));
  if (!entries.has(id)) throw notFound();
  const project = entries.get(id);
  return {
    title: project?.name ?? "Acervo",
    description: project?.summary ?? "Ficha em revisão.",
    hidden: !project,
  };
}
