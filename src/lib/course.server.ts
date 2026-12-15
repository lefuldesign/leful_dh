import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { activitySchema, lessonKinds, quizQuestionSchema, type Course, type LessonKind } from "./course-validation";
import { z } from "zod";

const textList = (value: unknown): string[] => (Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : []);

/** Lê cursos com unidades e aulas; a visibilidade é decidida pelas regras de acesso do banco. */
export async function loadCourses(client: SupabaseClient<Database>, onlyPublished: boolean): Promise<Course[]> {
  let query = client
    .from("courses")
    .select("id,slug,title,subtitle,description,cover_url,hours,authors,institution,accessibility,published,position")
    .order("position")
    .order("created_at");
  if (onlyPublished) query = query.eq("published", true);
  const { data: courses, error } = await query;
  if (error) throw new Error("Não foi possível carregar os cursos.");
  if (courses.length === 0) return [];
  const { data: units, error: unitError } = await client
    .from("course_units")
    .select("id,course_id,slug,title,subtitle,description,duration,lesson_count,topics,objectives,activities,position")
    .in("course_id", courses.map((c) => c.id))
    .order("position")
    .order("created_at");
  if (unitError) throw new Error("Não foi possível carregar as unidades.");
  const unitIds = units.map((u) => u.id);
  const lessons = unitIds.length
    ? await client
        .from("course_lessons")
        .select("id,unit_id,kind,title,description,duration,media_url,body,quiz,position")
        .in("unit_id", unitIds)
        .order("position")
        .order("created_at")
    : { data: [], error: null };
  if (lessons.error) throw new Error("Não foi possível carregar as aulas.");
  return courses.map((c) => ({
    ...c,
    accessibility: textList(c.accessibility),
    units: units
      .filter((u) => u.course_id === c.id)
      .map((u) => ({
        ...u,
        topics: textList(u.topics),
        objectives: textList(u.objectives),
        activities: z.array(activitySchema).catch([]).parse(u.activities),
        lessons: (lessons.data ?? [])
          .filter((l) => l.unit_id === u.id)
          .map((l) => ({
            ...l,
            kind: (lessonKinds as readonly string[]).includes(l.kind) ? (l.kind as LessonKind) : "file",
            quiz: z.array(quizQuestionSchema).catch([]).parse(l.quiz),
          })),
      })),
  }));
}
