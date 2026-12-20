import css from "@/components/portal2/academy/academy.css?url";
import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { ContentError, ContentNotFound } from "@/components/admin/ContentError";
import { CourseUnitPage } from "@/components/portal2/academy/Course";
import { publicCoursesOptions } from "@/lib/course.functions";

export const Route = createFileRoute("/academy/cursos/$curso/$unidade")({
  loader: async ({ context, params }) => {
    const courses = await context.queryClient.ensureQueryData(publicCoursesOptions);
    const course = courses.find((c) => c.slug === params.curso);
    const unit = course?.units.find((u) => u.slug === params.unidade);
    if (!course || !unit) throw notFound();
    return {
      title: unit.title,
      course: course.title,
      description: unit.subtitle || unit.description,
    };
  },
  head: ({ loaderData }) => {
    const title = loaderData
      ? `${loaderData.title} | ${loaderData.course}`
      : "Unidade | LeFul Academy";
    const description = (loaderData?.description ?? "Unidade de curso da LeFul Academy.").slice(
      0,
      160,
    );
    return {
      links: [{ rel: "stylesheet", href: css }],
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
        ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  errorComponent: ContentError,
  notFoundComponent: ContentNotFound,
  component: UnitRoute,
});

function UnitRoute() {
  const { curso, unidade } = Route.useParams();
  const { data } = useSuspenseQuery(publicCoursesOptions);
  const course = data.find((c) => c.slug === curso);
  const unit = course?.units.find((u) => u.slug === unidade);
  return course && unit ? <CourseUnitPage course={course} unit={unit} /> : <ContentNotFound />;
}
