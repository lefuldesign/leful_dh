import { useSuspenseQuery } from "@tanstack/react-query";
import { options } from "./loader";
import { projectsFrom, reviewed } from "./catalog";
import { ProjectDetail } from "./Portfolio";
import { ContentNotFound } from "@/components/admin/ContentError";

export function ProjectPage({ id }: { id: string }) {
  const { data } = useSuspenseQuery(options);
  const entries = projectsFrom(data);
  if (!entries.has(id)) return <ContentNotFound />;
  return <ProjectDetail project={entries.get(id) ?? null} projects={reviewed(entries)} />;
}
