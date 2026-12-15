import { createFileRoute } from "@tanstack/react-router";
import CourseManager from "@/components/admin/CourseManager";
import { adminCoursesOptions } from "@/lib/course.functions";

export const Route = createFileRoute("/_authenticated/admin/cursos")({
  loader: ({ context }) => context.queryClient.ensureQueryData(adminCoursesOptions),
  head: () => ({ meta: [{ title: "Cursos | Administração LeFul" }, { name: "robots", content: "noindex, nofollow" }] }),
  component: CourseManager,
});
