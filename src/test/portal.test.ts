import { describe, expect, it } from "vitest";
import { embedVideoUrl, sanitizeSlideHtml, slideSchema } from "@/lib/portal-validation";
import { getSafeRedirect } from "@/lib/auth";

describe("portais", () => {
  it("login sem destino leva à conta", () => { expect(getSafeRedirect(undefined)).toBe("/minha-conta"); });
  it("remove scripts e eventos do texto do slide", () => {
    expect(sanitizeSlideHtml('<b onclick="x()">a</b><script>alert(1)</script>')).toBe("<b>a</b>");
  });
  it("converte link do YouTube", () => { expect(embedVideoUrl("https://youtu.be/abc12345")?.src).toContain("/embed/abc12345"); });
  it("recusa imagem sem https", () => {
    expect(slideSchema.safeParse({ id: "1", title: "", body: "", bg: "#000000", fg: "#ffffff", imageUrl: "http://x", videoUrl: "", shapes: [], layout: "left" }).success).toBe(false);
  });
});
