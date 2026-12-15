import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { ContentError, ContentNotFound } from "@/components/admin/ContentError";
import { CourseLanding } from "@/legacy/course/CoursePages";
import { publicCoursesOptions } from "@/lib/course.functions";

export const Route = createFileRoute("/academy/cursos/$curso/")({
  loader: async ({ context, params }) => {
    const courses = await context.queryClient.ensureQueryData(publicCoursesOptions);
    const course = courses.find((c) => c.slug === params.curso);
    if (!course) throw notFound();
    return { title: course.title, description: course.subtitle || course.description, cover: course.cover_url };
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.title} | LeFul Academy` : "Curso | LeFul Academy";
    const description = (loaderData?.description ?? "Curso da LeFul Academy.").slice(0, 160);
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(loaderData && /^https:\/\//.test(loaderData.cover) ? [{ property: "og:image", content: loaderData.cover }, { name: "twitter:image", content: loaderData.cover }] : []),
        ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  errorComponent: ContentError,
  notFoundComponent: ContentNotFound,
  component: CoursePage,
});

function CoursePage() {
  const { curso } = Route.useParams();
  const { data } = useSuspenseQuery(publicCoursesOptions);
  const course = data.find((c) => c.slug === curso);
  return course ? <CourseLanding course={course} /> : <ContentNotFound />;
}
