import { useId, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { isAllowedMediaFile, MEDIA_BUCKET, mediaUrl, RESTRICTED_BUCKET, RESTRICTED_PREFIX, uploadPath } from "@/lib/media";

/** Envia um arquivo ao repositório de mídias do site e devolve o endereço para usar nas páginas. */
export async function uploadSiteMedia(file: File, reserved = false): Promise<string> {
  if (!isAllowedMediaFile(file.name)) throw new Error("Use imagens, vídeos, áudios, PDF, EPUB ou documentos Office. Páginas HTML e arquivos executáveis não são aceitos.");
  const path = uploadPath(file.name, Date.now());
  const { error } = await supabase.storage.from(reserved ? RESTRICTED_BUCKET : MEDIA_BUCKET).upload(path, file, { contentType: file.type || "application/octet-stream", upsert: false });
  if (error) throw new Error("Não foi possível enviar o arquivo. Confira o tamanho (até 200 MB) e tente novamente.");
  return reserved ? `${RESTRICTED_PREFIX}${path}` : mediaUrl(path);
}

type Props = { label: string; value: string; onChange: (value: string) => void; accept?: string; placeholder?: string; id?: string; required?: boolean; hideLabel?: boolean; reserved?: boolean };

/** Campo de endereço com botão para enviar o arquivo direto do computador. */
export function MediaField({ label, value, onChange, accept, placeholder = "https://… ou envie um arquivo", id, required, hideLabel = false, reserved = false }: Props) {
  const auto = useId();
  const fieldId = id ?? auto;
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  return (
    <div>
      {!hideLabel && <label htmlFor={fieldId} className="form-label fw-semibold">{label}{required ? " *" : ""}</label>}
      <div className="input-group">
        <input id={fieldId} className="form-control" value={value} placeholder={placeholder} required={required} onChange={(e) => onChange(e.target.value.trim())} />
        <label className={`btn btn-outline-primary mb-0${busy ? " disabled" : ""}`}>
          {busy ? "Enviando…" : "Enviar arquivo"}
          <input type="file" className="visually-hidden" accept={accept} disabled={busy} aria-label={`Enviar arquivo para ${label}`}
            onChange={async (e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (!file) return;
              setBusy(true); setError("");
              try { onChange(await uploadSiteMedia(file, reserved)); }
              catch (err) { setError(err instanceof Error ? err.message : "Não foi possível enviar o arquivo."); }
              finally { setBusy(false); }
            }} />
        </label>
      </div>
      {error && <p role="alert" className="text-danger small mt-1 mb-0">{error}</p>}
    </div>
  );
}
