/** Arquivos enviados pelo painel são servidos por este caminho estável. */
export const MEDIA_PREFIX = "/api/public/media/";
export const MEDIA_BUCKET = "site-media";
export const CLIENT_BUCKET = "client-files";
export const RESTRICTED_BUCKET = "restricted-media";
export const RESTRICTED_PREFIX = "/private-media/";
export const MEDIA_FOLDER = "uploads";

const pathPattern = /^[a-z0-9][a-z0-9_.-]*(\/[a-z0-9][a-z0-9_.-]*){0,4}$/;

export function isMediaPath(path: string): boolean {
  return path.length <= 300 && pathPattern.test(path) && !path.includes("..");
}
export function mediaUrl(path: string): string {
  return `${MEDIA_PREFIX}${path}`;
}
/** Nome de arquivo seguro: minúsculas, sem acentos nem espaços, extensão preservada. */
export function safeFileName(name: string): string {
  const clean = name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9.]+/g, "-")
    .replace(/^[-.]+|-+$/g, "")
    .replace(/\.{2,}/g, ".");
  return (clean || "arquivo").slice(-120).replace(/^[-.]+/, "") || "arquivo";
}
export function uploadPath(name: string, stamp: number, folder: string = MEDIA_FOLDER): string {
  return `${folder}/${stamp.toString(36)}-${safeFileName(name)}`;
}
export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export function isAllowedMediaFile(name: string): boolean {
  return /\.(jpe?g|png|webp|gif|avif|mp4|webm|mov|mp3|m4a|wav|ogg|aac|flac|pdf|epub|docx|pptx|xlsx|txt|csv|zip)$/i.test(name);
}
