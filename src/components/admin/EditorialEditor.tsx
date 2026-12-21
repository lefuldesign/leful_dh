import academyCss from "../portal2/academy/academy.css?url";
import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { editorialFields, editorialValues, fieldLimit, type EditorialPage } from "@/lib/editorial";
import { editorialError } from "@/lib/content-validation";
import Home from "../portal2/Home";
import Academy from "../portal2/academy/Academy";

function Preview({ page, values }: { page: EditorialPage; values: Record<string, string> }) {
  const [mobile, setMobile] = useState(true);
  const [doc, setDoc] = useState<Document | null>(null);
  return (
    <section aria-label="Prévia local" className="mt-4 border-top pt-3">
      <h3>Prévia sem publicação</h3>
      <p>
        Confira a composição. Os links estão inativos.{" "}
        {page === "academy"
          ? "A amostra usa apenas a abertura e os caminhos, sem registros do catálogo."
          : ""}
      </p>
      <button
        type="button"
        className="btn btn-outline-dark mb-2"
        onClick={() => setMobile(!mobile)}
      >
        Ver em {mobile ? "desktop" : "celular"}
      </button>
      <div
        tabIndex={0}
        role="region"
        aria-label="Área de rolagem da prévia"
        style={{ overflow: "auto", maxHeight: "70vh" }}
      >
        <iframe
          title="Composição editorial"
          sandbox="allow-same-origin"
          srcDoc={
            '<!doctype html><html lang="pt-BR"><head></head><body><div id="conteudo" inert></div></body></html>'
          }
          style={{
            width: mobile ? 390 : 1280,
            maxWidth: "none",
            height: page === "home" ? 3800 : 1050,
            border: 0,
            display: "block",
          }}
          onLoad={(e) => {
            const d = e.currentTarget.contentDocument;
            if (!d?.getElementById("conteudo")) return;
            document
              .querySelectorAll('style,link[rel="stylesheet"]')
              .forEach((n) => d.head.append(n.cloneNode(true)));
            if (page === "academy") {
              const link = d.createElement("link");
              link.rel = "stylesheet";
              link.href = academyCss;
              d.head.append(link);
              const style = d.createElement("style");
              style.textContent = ".ac > section {display:none!important}";
              d.head.append(style);
            }
            setDoc(d);
          }}
        />
        {doc &&
          createPortal(
            page === "home" ? (
              <Home pageText={values} />
            ) : (
              <Academy courses={[]} content={{ pageCopy: [values] }} />
            ),
            doc.getElementById("conteudo")!,
          )}
      </div>
    </section>
  );
}

export function EditorialEditor({
  page,
  content,
  busy,
  error,
  onSave,
  onCancel,
}: {
  page: EditorialPage;
  content: Record<string, unknown>;
  busy: boolean;
  error: string;
  onSave: (values: Record<string, string>) => void;
  onCancel: () => void;
}) {
  const fields = editorialFields[page];
  const [values, setValues] = useState<Record<string, string>>(() =>
    editorialValues(page, content),
  );
  const [group, setGroup] = useState("Abertura");
  const [preview, setPreview] = useState(false);
  const [problem, setProblem] = useState("");
  const notice = useRef<HTMLParagraphElement>(null);
  const select = useRef<HTMLSelectElement>(null);
  useEffect(() => {
    select.current?.focus();
  }, []);
  useEffect(() => {
    if (error) notice.current?.focus();
  }, [error]);
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        for (const f of fields) {
          const reason = editorialError(f, values[f.key] ?? "");
          if (reason) {
            setGroup(f.group);
            setProblem(reason);
            requestAnimationFrame(() => document.getElementById("edit-" + f.key)?.focus());
            return;
          }
        }
        if (window.confirm("Publicar as alterações de todas as seções agora?")) onSave(values);
      }}
    >
      <fieldset disabled={busy}>
        <legend>Textos da página</legend>
        <label htmlFor="edit-section" className="fw-bold">
          Seção da página
        </label>
        <select
          ref={select}
          id="edit-section"
          className="form-select"
          value={group}
          onChange={(e) => setGroup(e.target.value)}
        >
          {[...new Set(fields.map((f) => f.group))].map((g) => (
            <option key={g}>{g}</option>
          ))}
        </select>
        <h3 className="mt-4">{group}</h3>
        <p>
          Use texto simples. * indica campo obrigatório. Publicar atualiza todas as seções
          imediatamente.
        </p>
        {fields
          .filter((f) => f.group === group)
          .map((f) => {
            const props = {
              id: "edit-" + f.key,
              required: f.required,
              value: values[f.key] ?? "",
              "aria-describedby": "hint-" + f.key,
              onChange: (
                e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
              ) => {
                setProblem("");
                setValues({ ...values, [f.key]: e.target.value });
              },
            };
            return (
              <div className="mb-3" key={f.key}>
                <label className="form-label fw-semibold" htmlFor={props.id}>
                  {f.label}
                  {f.required ? " *" : ""}
                </label>
                {f.kind === "visibility" ? (
                  <select className="form-select" {...props}>
                    <option value="sim">Exibir</option>
                    <option value="não">Ocultar</option>
                  </select>
                ) : f.kind === "textarea" ? (
                  <textarea className="form-control" rows={3} {...props} />
                ) : (
                  <input className="form-control" {...props} />
                )}
                <small id={"hint-" + f.key}>
                  {f.kind === "visibility"
                    ? "Ocultar preserva os textos da seção."
                    : (f.kind === "link" ? "Caminho iniciado por / ou endereço HTTPS. " : "") +
                      fieldLimit(f) +
                      " caracteres no máximo."}
                </small>
              </div>
            );
          })}
        <p role="alert" tabIndex={-1} ref={notice}>
          {problem || error}
        </p>
        <div className="d-flex gap-2 flex-wrap">
          <button
            type="button"
            className="btn btn-outline-dark"
            aria-expanded={preview}
            onClick={() => setPreview(!preview)}
          >
            {preview ? "Fechar prévia" : "Pré-visualizar"}
          </button>
          <button type="submit" className="btn btn-primary">
            {busy ? "Publicando…" : "Publicar alterações"}
          </button>
          <button className="btn btn-outline-dark" type="button" onClick={onCancel}>
            Cancelar edição
          </button>
        </div>
      </fieldset>
      {preview && <Preview page={page} values={values} />}
    </form>
  );
}
