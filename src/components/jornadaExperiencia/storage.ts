import { seal, resume, type State } from "@/lib/jornadaExperiencia";
const slot = "leful.jornada.v2";
let keyPromise: Promise<CryptoKey> | undefined;
async function getKey() {
  const generated = await crypto.subtle.generateKey({ name: "HMAC", hash: "SHA-256" }, false, [
    "sign",
    "verify",
  ]);
  return new Promise<CryptoKey>((resolve, reject) => {
    const open = indexedDB.open("leful.jornada", 1);
    open.onupgradeneeded = () => open.result.createObjectStore("keys");
    open.onerror = () => reject(open.error);
    open.onblocked = () => reject(new Error("Armazenamento indisponível"));
    open.onsuccess = () => {
      const db = open.result,
        tx = db.transaction("keys", "readwrite"),
        store = tx.objectStore("keys"),
        read = store.get("local");
      read.onsuccess = () => {
        if (!read.result) store.add(generated, "local");
      };
      tx.oncomplete = () => {
        db.close();
        resolve(read.result ?? generated);
      };
      tx.onabort = () => {
        db.close();
        reject(tx.error);
      };
    };
  });
}
const key = () => (keyPromise ??= getKey());
let revision = 0;
export async function loadGame() {
  const raw = localStorage.getItem(slot);
  if (raw === null) return null;
  const game = await resume(raw, await key());
  if (!game)
    throw new Error(
      "Partida incompatível ou alterada. Exclua o registro nas configurações para recomeçar.",
    );
  return game;
}
export async function saveGame(game: State) {
  const n = ++revision,
    raw = await seal(game, await key());
  if (n !== revision) return false;
  localStorage.setItem(slot, raw);
  return true;
}
export function clearGame() {
  revision++;
  localStorage.removeItem(slot);
}
