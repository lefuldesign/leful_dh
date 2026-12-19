import type { State } from "./engine";
// Key management belongs to the caller. Never embed key material in the save.
export async function seal(g: State, key: CryptoKey) {
  const payload = JSON.stringify(g);
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
  return JSON.stringify({ payload, signature: Array.from(new Uint8Array(signature)) });
}
export async function verify(raw: string, key: CryptoKey): Promise<string | null> {
  try {
    const { payload, signature } = JSON.parse(raw);
    if (
      typeof payload !== "string" ||
      !Array.isArray(signature) ||
      !signature.every((n) => Number.isInteger(n) && n >= 0 && n <= 255)
    )
      return null;
    return (await crypto.subtle.verify(
      "HMAC",
      key,
      new Uint8Array(signature),
      new TextEncoder().encode(payload),
    ))
      ? payload
      : null;
  } catch {
    return null;
  }
}
