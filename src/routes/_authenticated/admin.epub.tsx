import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { uploadSiteMedia } from "@/components/admin/MediaField";
import { buildEpubFiles, epubTemplates, extractImages, sanitizeEpubHtml, splitChapters, type Chapter, type EpubImage, type EpubTemplate } from "@/lib/epub-builder";
import { safeFileName } from "@/lib/media";

export const Route = createFileRoute("/_authenticated/admin/epub")({
  head: () => ({ meta: [{ title: "Conversor de livros | Administração LeFul" }, { name: "robots", content: "noindex, nofollow" }] }),
  component: EpubConverter,
});

function EpubConverter() {
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [images, setImages] = useState<EpubImage[]>([]);
  const [cover, setCover] = useState<EpubImage | null>(null);
  const [template, setTemplate] = useState<EpubTemplate>("editorial");
  const [meta, setMeta] = useState({ title: "", author: "", publisher: "LeFul Design House", description: "", language: "pt-BR" });
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [warnings, setWarnings] = useState<string[]>([]);
  const [savedUrl, setSavedUrl] = useState("");
  const [busy, setBusy] = useState(false);

  async function readWord(file: File) {
    setError(""); setStatus("Lendo o documento…"); setSavedUrl(""); setBusy(true);
    try {
      if (!/\.docx$/i.test(file.name)) throw new Error("Envie um arquivo Word no formato .docx.");
      const mod = await import("mammoth/mammoth.browser");
      const convert = mod.convertToHtml ?? mod.default?.convertToHtml;
      if (!convert) throw new Error("O leitor de documentos Word não carregou. Recarregue a página.");
      const result = await convert({ arrayBuffer: await file.arrayBuffer() });
      const extracted = extractImages(result.value);
      const found = splitChapters(sanitizeEpubHtml(extracted.html), file.name.replace(/\.docx$/i, ""));
      if (found.length === 0) throw new Error("O documento não tem texto para converter.");
      setChapters(found); setImages(extracted.images);
      setWarnings(/<h1\b/i.test(result.value) ? [] : ["O documento não usa o estilo “Título 1”, então virou um único capítulo. Aplique “Título 1” aos nomes dos capítulos no Word e envie de novo."]);
      setMeta((m) => ({ ...m, title: m.title || file.name.replace(/\.docx$/i, "") }));
      setStatus(`${found.length} capítulo(s) e ${extracted.images.length} imagem(ns) encontrados.`);
    } catch (e) {
      setChapters([]); setStatus("");
      setError(e instanceof Error ? e.message : "Não foi possível ler o documento.");
    } finally { setBusy(false); }
  }

  async function readCover(file: File) {
    if (!["image/jpeg", "image/png"].includes(file.type)) { setError("A capa deve ser uma imagem JPG ou PNG."); return; }
    setCover({ name: file.name, type: file.type, data: new Uint8Array(await file.arrayBuffer()) });
  }

  async function makeBlob(): Promise<Blob> {
    const { default: JSZip } = await import("jszip");
    const zip = new JSZip();
    const files = buildEpubFiles({
      meta: { ...meta, title: meta.title.trim() || "Livro", identifier: `urn:uuid:${crypto.randomUUID()}`, modified: new Date().toISOString().replace(/\.\d+Z$/, "Z") },
      chapters, template, images, cover,
    });
    files.forEach((f) => zip.file(f.path, f.content, f.path === "mimetype" ? { compression: "STORE" } : {}));
    return zip.generateAsync({ type: "blob", mimeType: "application/epub+zip", compression: "DEFLATE" });
  }
  const fileName = () => `${safeFileName(meta.title || "livro")}.epub`;

  async function download() {
    setBusy(true); setError("");
    try {
      const url = URL.createObjectURL(await makeBlob());
      const a = document.createElement("a"); a.href = url; a.download = fileName(); a.click();
      URL.revokeObjectURL(url);
      setStatus("Livro gerado e baixado.");
    } catch { setError("Não foi possível gerar o livro."); } finally { setBusy(false); }
  }
  async function saveToLibrary() {
    setBusy(true); setError("");
    try {
      const blob = await makeBlob();
      setSavedUrl(await uploadSiteMedia(new File([blob], fileName(), { type: "application/epub+zip" })));
      setStatus("Livro salvo nos arquivos do site.");
    } catch (e) { setError(e instanceof Error ? e.message : "Não foi possível salvar o livro."); } finally { setBusy(false); }
  }

  return (
    <main className="lf-cms-main container-fluid px-lg-5 py-5">
      <header className="mb-4">
        <span className="lf-badge lf-badge-blue mb-3">Livros digitais</span>
        <h1 className="display-6 fw-bold mt-3">Conversor de Word para EPUB</h1>
        <p className="lead">Envie um documento Word. Cada “Título 1” vira um capítulo, cada “Título 2” entra no sumário como seção, e o livro sai formatado no modelo escolhido.</p>
      </header>

      <section className="mb-5" aria-labelledby="epub-step-1">
        <h2 id="epub-step-1" className="h4 fw-bold"><span className="lf-kicker">01</span> Documento</h2>
        <label htmlFor="epub-docx" className="form-label fw-semibold">Arquivo Word (.docx)</label>
        <input id="epub-docx" type="file" className="form-control" accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document" disabled={busy}
          onChange={(e) => { const f = e.target.files?.[0]; if (f) void readWord(f); }} />
        {status && <p role="status" className="mt-2 mb-0">{status}</p>}
        {error && <p role="alert" className="text-danger mt-2 mb-0">{error}</p>}
        {warnings.map((w) => <p key={w} className="alert alert-warning mt-3 mb-0">{w}</p>)}
      </section>

      {chapters.length > 0 && (
        <>
          <section className="mb-5" aria-labelledby="epub-step-2">
            <h2 id="epub-step-2" className="h4 fw-bold"><span className="lf-kicker">02</span> Modelo do livro</h2>
            <div className="row g-3">
              {(Object.keys(epubTemplates) as EpubTemplate[]).map((key) => (
                <div className="col-md-4" key={key}>
                  <div className="form-check border-top border-dark pt-3">
                    <input className="form-check-input" type="radio" name="epub-template" id={`tpl-${key}`} checked={template === key} onChange={() => setTemplate(key)} />
                    <label className="form-check-label" htmlFor={`tpl-${key}`}><strong>{epubTemplates[key].label}</strong><br /><small>{epubTemplates[key].description}</small></label>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-5" aria-labelledby="epub-step-3">
            <h2 id="epub-step-3" className="h4 fw-bold"><span className="lf-kicker">03</span> Dados do livro</h2>
            <div className="row g-3">
              <div className="col-lg-6"><label htmlFor="epub-title" className="form-label fw-semibold">Título</label><input id="epub-title" className="form-control" value={meta.title} onChange={(e) => setMeta({ ...meta, title: e.target.value })} /></div>
              <div className="col-lg-6"><label htmlFor="epub-author" className="form-label fw-semibold">Autoria</label><input id="epub-author" className="form-control" value={meta.author} onChange={(e) => setMeta({ ...meta, author: e.target.value })} /></div>
              <div className="col-lg-6"><label htmlFor="epub-publisher" className="form-label fw-semibold">Editora</label><input id="epub-publisher" className="form-control" value={meta.publisher} onChange={(e) => setMeta({ ...meta, publisher: e.target.value })} /></div>
              <div className="col-lg-6"><label htmlFor="epub-cover" className="form-label fw-semibold">Capa (JPG ou PNG, opcional)</label><input id="epub-cover" type="file" className="form-control" accept="image/jpeg,image/png" onChange={(e) => { const f = e.target.files?.[0]; if (f) void readCover(f); }} />{cover && <small className="text-success">Capa: {cover.name}</small>}</div>
              <div className="col-12"><label htmlFor="epub-desc" className="form-label fw-semibold">Descrição</label><textarea id="epub-desc" className="form-control" rows={2} value={meta.description} onChange={(e) => setMeta({ ...meta, description: e.target.value })} /></div>
            </div>
          </section>

          <section className="mb-5" aria-labelledby="epub-step-4">
            <h2 id="epub-step-4" className="h4 fw-bold"><span className="lf-kicker">04</span> Sumário gerado</h2>
            <p className="small text-muted">Ajuste os títulos dos capítulos se precisar.</p>
            <ol className="ps-3">
              {chapters.map((c, i) => (
                <li key={i} className="mb-2">
                  <input className="form-control" aria-label={`Título do capítulo ${i + 1}`} value={c.title} onChange={(e) => setChapters((all) => all.map((item, k) => (k === i ? { ...item, title: e.target.value } : item)))} />
                  {c.sections.length > 0 && <ul className="small mt-1 mb-0">{c.sections.map((s) => <li key={s.anchor}>{s.title}</li>)}</ul>}
                </li>
              ))}
            </ol>
          </section>

          <div className="d-flex flex-wrap gap-2">
            <button className="btn lf-btn-orange btn-lg" disabled={busy} onClick={() => void download()}>Baixar livro EPUB</button>
            <button className="btn btn-outline-dark btn-lg" disabled={busy} onClick={() => void saveToLibrary()}>Salvar nos arquivos do site</button>
          </div>
          {savedUrl && <p className="mt-3">Endereço para usar em uma aula do tipo e-book: <code>{savedUrl}</code></p>}
        </>
      )}
    </main>
  );
}
