import sanitizeHtml from "sanitize-html";
import { z } from "zod";

export const taskStatusSchema = z.enum(["todo", "doing", "done"]);
export type TaskStatus = z.infer<typeof taskStatusSchema>;

const safeUrl = z.string().max(2000).refine((v) => v === "" || /^https:\/\//.test(v) || v.startsWith("/"), "Use um endereço https.");
export const slideSchema = z.object({
  id: z.string().max(60),
  title: z.string().max(300),
  body: z.string().max(20000),
  bg: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  fg: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  imageUrl: safeUrl,
  videoUrl: safeUrl,
  shapes: z.array(z.enum(["triangle", "circle", "grid", "dots"])).max(4),
  layout: z.enum(["left", "center"]),
});
export const slideDeckSchema = z.array(slideSchema).max(100);
export type Slide = z.infer<typeof slideSchema>;

/** Permite apenas formatação básica no texto dos slides. */
export function sanitizeSlideHtml(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: ["p", "div", "span", "br", "b", "strong", "i", "em", "u", "s", "strike", "h2", "h3", "h4", "ul", "ol", "li", "blockquote", "a", "font"],
    allowedAttributes: { "*": ["style"], a: ["href", "title"], font: ["color", "size", "face"] },
    allowedStyles: {
      "*": {
        color: [/^#[0-9a-fA-F]{3,8}$/, /^rgb\(\s*\d+,\s*\d+,\s*\d+\s*\)$/],
        "background-color": [/^#[0-9a-fA-F]{3,8}$/],
        "font-size": [/^\d+(?:\.\d+)?(?:px|em|rem|%)$/],
        "text-align": [/^(left|right|center|justify)$/],
        "font-weight": [/^(bold|normal|[1-9]00)$/],
        "font-style": [/^(normal|italic)$/],
        "text-decoration": [/^(underline|line-through|none)$/],
      },
    },
    allowedSchemes: ["https", "mailto"],
    allowProtocolRelative: false,
  });
}

/** Converte links do YouTube/Vimeo em endereço incorporável. */
export function embedVideoUrl(url: string): { kind: "iframe" | "video"; src: string } | null {
  if (!url) return null;
  const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{6,})/);
  if (yt) return { kind: "iframe", src: `https://www.youtube-nocookie.com/embed/${yt[1]}` };
  const vm = url.match(/vimeo\.com\/(\d+)/);
  if (vm) return { kind: "iframe", src: `https://player.vimeo.com/video/${vm[1]}` };
  return { kind: "video", src: url };
}

export const taskColumns: { status: TaskStatus; label: string }[] = [
  { status: "todo", label: "A fazer" },
  { status: "doing", label: "Fazendo" },
  { status: "done", label: "Feito" },
];
