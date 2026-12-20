import type { Course } from "@/lib/course-validation";
export const pilot = "janelas-para-o-futuro";
export const root = (course: Course) => "/academy/cursos/" + course.slug;
export const program = "Programa disponível para consulta";
export const neutral = "Consulte a equipe sobre disponibilidade";
export function status(c: Course) {
  return c.units.length ? program : neutral;
}
export type Entry = Record<string, unknown>;
export const field = (e: Entry, key = "titulo") => String(e[key] ?? "").trim();
export const game = (e: Entry) => /Jornada da Acessibilidade/i.test(field(e));
export function lessonMinutes(c: Course) {
  const times = c.units.flatMap((u) => u.lessons.map((l) => /^(\d+) min$/.exec(l.duration)?.[1]));
  return times.length && times.every(Boolean)
    ? times.reduce<number>((sum, t) => sum + Number(t), 0)
    : null;
}
