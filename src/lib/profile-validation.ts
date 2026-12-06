export type ProfileInput = {
  fullName: string;
  avatarUrl: string;
};

export function validateProfileInput(input: ProfileInput): string | null {
  const fullName = input.fullName.trim();
  const avatarUrl = input.avatarUrl.trim();

  if (fullName.length < 2 || fullName.length > 100) {
    return "Informe um nome entre 2 e 100 caracteres.";
  }

  if (avatarUrl.length > 500) {
    return "O endereço da foto deve ter no máximo 500 caracteres.";
  }

  if (avatarUrl) {
    try {
      const url = new URL(avatarUrl);
      if (url.protocol !== "https:") return "A foto deve usar um endereço HTTPS.";
    } catch {
      return "Informe um endereço de foto válido.";
    }
  }

  return null;
}

export function normalizeProfileInput(input: ProfileInput): ProfileInput {
  return { fullName: input.fullName.trim(), avatarUrl: input.avatarUrl.trim() };
}
