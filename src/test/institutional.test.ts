import { describe, it, expect, vi } from "vitest";
import { institutionalPages, institutionalConfig } from "@/lib/institutional-config";
import { saveContentSchema } from "@/lib/content-validation";
import { listContent, requireContentAdmin } from "@/lib/content.server";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
const id = "aabbccdd-1234-4567-8910-111213141516";

describe("Gestão institucional", () => {
  it.each(institutionalPages)("preserva originais e aplica edições de %s", async (page) => {
    const fields = institutionalConfig[page].sections["pageCopy"]!.fields;
    const field = fields.find((f) => f.kind === "text")!;
    const query = { select: vi.fn().mockReturnThis(), eq: vi.fn().mockReturnThis(), single: vi.fn().mockResolvedValue({ data: { id, content: { [field.key]: "Texto editado" }, updated_at: "2026-12-17" }, error: null }) };
    const from = vi.fn().mockReturnValue(query);
    const rows = await listContent({ from } as unknown as SupabaseClient<Database>, page, true);
    expect(from).toHaveBeenCalledTimes(1);
    expect(from).toHaveBeenCalledWith("page_texts");
    const content = rows[0]?.content as Record<string, unknown>;
    expect(content[field.key]).toBe("Texto editado");
    const other = fields.find((f) => f.key !== field.key)!;
    expect(content[other.key]).toEqual(other.default);
    const saved = saveContentSchema.parse({ page, id, section: "pageCopy", content: rows[0]?.content, position: 0, published: true });
    expect(saved.content[field.key]).toBe("Texto editado");
    expect(() => saveContentSchema.parse({ ...saved, section: "novoBloco" })).toThrow();
  });
  it("recusa edição por pessoas sem permissão administrativa", async () => {
    const rpc = vi.fn().mockResolvedValue({ data: false, error: null });
    await expect(requireContentAdmin({ rpc } as unknown as SupabaseClient<Database>, id)).rejects.toThrow("Acesso restrito");
    expect(rpc).toHaveBeenCalledWith("has_role", { _user_id: id, _role: "admin" });
  });
  it("recusa destinos inseguros e mantém as credenciais como lista", () => {
    const fields = institutionalConfig["sobre"].sections["pageCopy"]!.fields;
    const link = fields.find((f) => f.kind === "link")!;
    const data = { page: "sobre", id, section: "pageCopy", position: 0, published: true, content: { [link.key]: "javascript:alert(1)" } };
    expect(() => saveContentSchema.parse(data)).toThrow();
    const valid = saveContentSchema.parse({ ...data, content: { [link.key]: "/contato", lideranca_chaves: ["Credencial real"] } });
    expect(valid.content["lideranca_chaves"]).toEqual(["Credencial real"]);
  });
});
