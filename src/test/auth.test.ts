import { describe, expect, it } from "vitest";

import { getSafeRedirect } from "@/lib/auth";
import { validateProfileInput } from "@/lib/profile-validation";

describe("Acesso à área administrativa", () => {
  it("preserva o endereço administrativo solicitado após o login", () => {
    expect(getSafeRedirect("/admin/identidade-visual")).toBe("/admin/identidade-visual");
  });

  it("não aceita destino externo após o login", () => {
    expect(getSafeRedirect("https://exemplo.com/roubo")).toBe("/minha-conta");
    expect(getSafeRedirect("//exemplo.com")).toBe("/minha-conta");
  });
});

describe("Perfil do usuário", () => {
  it("exige um nome entre 2 e 100 caracteres", () => {
    expect(validateProfileInput({ fullName: "A", avatarUrl: "" })).toBe("Informe um nome entre 2 e 100 caracteres.");
    expect(validateProfileInput({ fullName: "Renan Binda", avatarUrl: "" })).toBeNull();
  });

  it("aceita somente foto com endereço HTTPS", () => {
    expect(validateProfileInput({ fullName: "Renan Binda", avatarUrl: "http://exemplo.com/foto.jpg" })).toBe("A foto deve usar um endereço HTTPS.");
    expect(validateProfileInput({ fullName: "Renan Binda", avatarUrl: "https://exemplo.com/foto.jpg" })).toBeNull();
  });
});
