import { adminContentOptions } from "@/lib/content.functions";
import { adminCoursesOptions } from "@/lib/course.functions";
import { mediaUses } from "@/lib/editorial-support";
import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { uploadSiteMedia } from "@/components/admin/MediaField";
import { supabase } from "@/integrations/supabase/client";
import { formatBytes, MEDIA_BUCKET, MEDIA_FOLDER, mediaUrl } from "@/lib/media";

export const Route = createFileRoute("/_authenticated/admin/midias")({
  head: () => ({
    meta: [
      { title: "Arquivos do site | Administração LeFul" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: MediaLibrary,
});

async function listMedia() {
  const { data, error } = await supabase.storage
    .from(MEDIA_BUCKET)
    .list(MEDIA_FOLDER, { limit: 500, sortBy: { column: "created_at", order: "desc" } });
  if (error) throw new Error("Não foi possível listar os arquivos.");
  return data
    .filter((f) => f.id)
    .map((f) => ({
      name: f.name,
      size: Number(f.metadata?.["size"] ?? 0),
      type: String(f.metadata?.["mimetype"] ?? ""),
      createdAt: f.created_at ?? "",
    }));
}

function MediaLibrary() {
  const qc = useQueryClient();
  const {
    data = [],
    isPending,
    error,
  } = useQuery({ queryKey: ["admin-media"], queryFn: listMedia });
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [removing, setRemoving] = useState("");
  const refresh = () => qc.invalidateQueries({ queryKey: ["admin-media"] });

  async function upload(files: File[]) {
    setBusy(true);
    setStatus("Enviando…");
    try {
      for (const file of files) await uploadSiteMedia(file);
      await refresh();
      setStatus(`${files.length} arquivo(s) enviado(s).`);
    } catch (e) {
      setStatus(e instanceof Error ? e.message : "Não foi possível enviar.");
    } finally {
      setBusy(false);
    }
  }
  async function inspect(name: string, deleting = false) {
    setBusy(true);
    setStatus("Conferindo referências…");
    setRemoving("");
    try {
      const pages = [
        "home",
        "sobre",
        "manifesto",
        "contato",
        "servicos",
        "projetos",
        "academy",
      ] as const;
      const items = await Promise.all(
        pages.map(async (p) => [p, await qc.fetchQuery(adminContentOptions(p))] as const),
      );
      const uses = mediaUses(mediaUrl(MEDIA_FOLDER + "/" + name), {
        ...Object.fromEntries(items),
        cursos: await qc.fetchQuery(adminCoursesOptions),
      });
      if (uses.length) {
        setStatus("Exclusão bloqueada. Referências em " + uses.join(", ") + ".");
        return;
      }
      if (!deleting) {
        setStatus(
          "Sem referência direta nos registros consultados. Confira usos externos e arquivos fixos antes de excluir.",
        );
        setRemoving(name);
        return;
      }
      await remove(name);
    } catch {
      setStatus(
        "Conferência ou operação incompleta. Verifique a biblioteca antes de tentar novamente.",
      );
    } finally {
      setBusy(false);
    }
  }
  async function remove(name: string) {
    const { error: delError } = await supabase.storage
      .from(MEDIA_BUCKET)
      .remove([`${MEDIA_FOLDER}/${name}`]);
    setStatus(delError ? "Não foi possível excluir o arquivo." : "Arquivo excluído.");
    setRemoving("");
    await refresh();
  }
  async function copy(url: string) {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("Endereço copiado.");
    } catch {
      setStatus(`Endereço: ${url}`);
    }
  }

  return (
    <main className="lf-cms-main container-fluid px-lg-5 py-5">
      <header className="mb-4">
        <span className="lf-badge lf-badge-blue mb-3">Biblioteca</span>
        <h1 className="display-6 fw-bold mt-3">Arquivos do site</h1>
        <p className="lead">
          Imagens, vídeos, áudios, PDFs e livros enviados pelo painel. Copie o endereço para usar em
          projetos, cursos e slides. Cada arquivo pode ter até 200 MB.
        </p>
      </header>
      <label className={`btn lf-btn-orange mb-3${busy ? " disabled" : ""}`}>
        {busy ? "Enviando…" : "Enviar arquivos"}
        <input
          type="file"
          multiple
          className="visually-hidden"
          disabled={busy}
          aria-label="Enviar arquivos"
          onChange={(e) => {
            const files = Array.from(e.target.files ?? []);
            e.target.value = "";
            if (files.length) void upload(files);
          }}
        />
      </label>
      {status && <p role="status">{status}</p>}
      {error && (
        <p role="alert" className="text-danger">
          Não foi possível listar os arquivos.
        </p>
      )}
      {isPending ? (
        <p>Carregando…</p>
      ) : data.length === 0 ? (
        <p>Nenhum arquivo enviado ainda.</p>
      ) : (
        <ul className="list-group">
          {data.map((f) => {
            const url = mediaUrl(`${MEDIA_FOLDER}/${f.name}`);
            return (
              <li
                key={f.name}
                className="list-group-item d-flex flex-wrap align-items-center gap-3"
              >
                {f.type.startsWith("image/") ? (
                  <img
                    src={url}
                    alt=""
                    width={64}
                    height={48}
                    loading="lazy"
                    style={{ objectFit: "cover" }}
                  />
                ) : (
                  <span className="badge bg-dark" style={{ width: 64 }}>
                    {f.name.split(".").pop()?.toUpperCase()}
                  </span>
                )}
                <span className="flex-grow-1" style={{ minWidth: 0, overflowWrap: "anywhere" }}>
                  {f.name}
                  <br />
                  <small className="text-muted">
                    {formatBytes(f.size)} ·{" "}
                    {f.createdAt ? new Date(f.createdAt).toLocaleDateString("pt-BR") : ""}
                  </small>
                </span>
                <a
                  className="btn btn-sm btn-outline-secondary"
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Abrir
                </a>
                <button
                  className="btn btn-sm btn-outline-primary"
                  onClick={() => void copy(url)}
                  aria-label={`Copiar endereço de ${f.name}`}
                >
                  Copiar endereço
                </button>
                {removing === f.name ? (
                  <>
                    <button
                      className="btn btn-sm btn-danger"
                      disabled={busy}
                      onClick={() => void inspect(f.name, true)}
                    >
                      Confirmar exclusão
                    </button>
                    <button className="btn btn-sm btn-outline-dark" onClick={() => setRemoving("")}>
                      Cancelar
                    </button>
                  </>
                ) : (
                  <button
                    className="btn btn-sm btn-outline-danger"
                    disabled={busy}
                    onClick={() => void inspect(f.name)}
                    aria-label={`Verificar uso antes de excluir ${f.name}`}
                  >
                    Verificar uso antes de excluir
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}
