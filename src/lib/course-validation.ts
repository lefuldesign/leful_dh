import { z } from "zod";

export const lessonKinds = ["video", "podcast", "ebook", "file", "text", "quiz", "infographic", "forum"] as const;
export type LessonKind = (typeof lessonKinds)[number];
export const lessonKindLabels: Record<LessonKind, string> = {
  video: "Vídeo-aula",
  podcast: "Podcast ou áudio",
  ebook: "E-book (EPUB ou PDF)",
  file: "Arquivo para download",
  text: "Texto",
  quiz: "Quiz",
  infographic: "Infográfico",
  forum: "Fórum",
};

export function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use letras minúsculas, números e hifens.").max(80);
/** Aceita endereço https ou arquivo enviado pelo painel. */
export const mediaAddress = z
  .string()
  .trim()
  .max(2000)
  .refine((v) => v === "" || /^https:\/\/[^\s]+$/.test(v) || (v.startsWith("/") && !v.startsWith("//") && !/[\s\\]|\.\./.test(v)), "Use um endereço https ou envie o arquivo.");
const lines = z.array(z.string().trim().min(1).max(500)).max(60);

export const quizQuestionSchema = z
  .object({
    question: z.string().trim().min(1).max(600),
    options: z.array(z.string().trim().min(1).max(300)).min(2).max(6),
    answer: z.number().int().min(0).max(5),
  })
  .refine((q) => q.answer < q.options.length, "Indique a alternativa correta.");
export type QuizQuestion = z.infer<typeof quizQuestionSchema>;

export const activitySchema = z.object({
  title: z.string().trim().min(1).max(200),
  description: z.string().trim().max(1000),
  type: z.string().trim().max(60),
  points: z.number().int().min(0).max(1000),
  deadline: z.string().trim().max(60),
});
export type CourseActivity = z.infer<typeof activitySchema>;

export const courseInputSchema = z.object({
  id: z.uuid().optional(),
  slug,
  title: z.string().trim().min(1).max(200),
  subtitle: z.string().trim().max(300),
  description: z.string().trim().max(4000),
  cover_url: mediaAddress,
  hours: z.number().int().min(0).max(2000),
  authors: z.string().trim().max(300),
  institution: z.string().trim().max(300),
  accessibility: lines,
  published: z.boolean(),
  position: z.number().int().min(0).max(100000),
});
export const unitInputSchema = z.object({
  id: z.uuid().optional(),
  course_id: z.uuid(),
  slug,
  title: z.string().trim().min(1).max(200),
  subtitle: z.string().trim().max(300),
  description: z.string().trim().max(4000),
  duration: z.string().trim().max(60),
  lesson_count: z.number().int().min(0).max(500),
  topics: lines,
  objectives: lines,
  activities: z.array(activitySchema).max(30),
  position: z.number().int().min(0).max(100000),
});
export const lessonInputSchema = z.object({
  id: z.uuid().optional(),
  unit_id: z.uuid(),
  kind: z.enum(lessonKinds),
  title: z.string().trim().min(1).max(200),
  description: z.string().trim().max(1000),
  duration: z.string().trim().max(60),
  media_url: mediaAddress,
  body: z.string().max(60000),
  quiz: z.array(quizQuestionSchema).max(40),
  position: z.number().int().min(0).max(100000),
});
export type CourseInput = z.infer<typeof courseInputSchema>;
export type UnitInput = z.infer<typeof unitInputSchema>;
export type LessonInput = z.infer<typeof lessonInputSchema>;

export type Lesson = { id: string } & Omit<LessonInput, "id">;
export type Unit = { id: string } & Omit<UnitInput, "id"> & { lessons: Lesson[] };
export type Course = { id: string } & Omit<CourseInput, "id"> & { units: Unit[] };

/** Percentual de acertos de um quiz, de 0 a 100. */
export function quizScore(questions: QuizQuestion[], answers: (number | undefined)[]): number {
  if (questions.length === 0) return 0;
  const right = questions.filter((q, i) => answers[i] === q.answer).length;
  return Math.round((right / questions.length) * 100);
}
