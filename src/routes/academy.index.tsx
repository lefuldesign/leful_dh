import { useSuspenseQuery } from "@tanstack/react-query";
import { publicContentOptions, groupContent } from "@/lib/content.functions";
import { publicCoursesOptions } from "@/lib/course.functions";
import { ContentError, ContentNotFound } from "@/components/admin/ContentError";
import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Academy.jsx";

export const Route = createFileRoute("/academy/")({
  loader: ({ context }) => Promise.all([context.queryClient.ensureQueryData(publicContentOptions("academy")), context.queryClient.ensureQueryData(publicCoursesOptions)]),
  errorComponent: ContentError,
  notFoundComponent: ContentNotFound,
  head: () => ({
    meta: [
      { title: "Academy | LeFul" },
      { name: "description", content: "Pesquisa aplicada, publicações, cursos e workshops da LeFul Academy em Design, Tecnologia e Educação." },
      { property: "og:title", content: "Academy | LeFul" },
      { property: "og:description", content: "Pesquisa aplicada, publicações, cursos e workshops da LeFul Academy em Design, Tecnologia e Educação." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AcademyPage,
});

function AcademyPage() {
  const { data } = useSuspenseQuery(publicContentOptions("academy"));
  const { data: courses } = useSuspenseQuery(publicCoursesOptions);
  return <Page content={groupContent(data)} courses={courses} />;
}
