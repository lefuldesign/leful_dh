import { describe, expect, it } from "vitest";
import content from "../../.lovable/content/design-inclusivo.json";
import { courseInputSchema, unitInputSchema, lessonInputSchema, quizScore } from "@/lib/course-validation";
import { sanitizeSlideHtml } from "@/lib/portal-validation";

describe("primeira edição do curso Design Inclusivo", () => {
  it("preserva as 56 horas escolhidas e distribui a dedicação entre as unidades", () => {
    expect(content.course.hours).toBe(56);
    const hours = content.units.map((u) => Number(/^(\d+) horas$/.exec(u.duration)?.[1]));
    expect(hours.reduce((sum, h) => sum + h, 0)).toBe(content.course.hours);
  });

  it("aceita todo o material nos mesmos validadores usados pelo editor", () => {
    expect(courseInputSchema.safeParse(content.course).success).toBe(true);
    for (const unit of content.units) {
      expect(unitInputSchema.safeParse(unit).success).toBe(true);
      expect(unit.course_id).toBe(content.course.id);
      expect(content.lessons.filter((l) => l.unit_id === unit.id)).toHaveLength(unit.lesson_count);
    }
    for (const lesson of content.lessons) {
      expect(lessonInputSchema.safeParse(lesson).success).toBe(true);
      expect(content.units.some((u) => u.id === lesson.unit_id)).toBe(true);
    }
    expect(new Set(content.units.map((u) => u.slug)).size).toBe(content.units.length);
  });

  it("mantém as leituras disponíveis após a sanitização do leitor", () => {
    for (const lesson of content.lessons.filter((l) => l.kind === "text")) {
      expect(sanitizeSlideHtml(lesson.body)).toBe(lesson.body);
      expect(lesson.body.length).toBeGreaterThan(1800);
      expect(lesson.media_url).toBe("");
    }
  });

  it("permite conferir cada autoavaliação com alternativas distintas e gabarito válido", () => {
    for (const lesson of content.lessons.filter((l) => l.kind === "quiz")) {
      expect(quizScore(lesson.quiz, lesson.quiz.map((q) => q.answer))).toBe(100);
      expect(quizScore(lesson.quiz, lesson.quiz.map((q) => (q.answer + 1) % q.options.length))).toBe(0);
      for (const question of lesson.quiz) {
        expect(new Set(question.options).size).toBe(question.options.length);
      }
    }
  });
});