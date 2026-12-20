import { categories, refreshContent } from "@/lib/editorial-support";
import { EditorialEditor } from "./EditorialEditor";
import { useBlocker } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Link } from "@tanstack/react-router";
import {
  institutionalPages,
  institutionalPaths,
  type InstitutionalPage,
} from "@/lib/institutional-config";
import { MediaField } from "./MediaField";
import { contentConfig, type ContentPage, type ContentField } from "@/lib/content-config";
import {
  adminContentOptions,
  deleteContent,
  saveContent,
  type ContentRow,
} from "@/lib/content.functions";
import {
  contentTitle,
  readField,
  writeField,
  iconNames,
  styleNames,
  type SaveContentInput,
} from "@/lib/content-validation";

type Draft = SaveContentInput;
function recordContent(row: ContentRow): Record<string, unknown> {
  return row.content && typeof row.content === "object" && !Array.isArray(row.content)
    ? structuredClone(row.content)
    : {};
}
export default function ContentManager({ page }: { page: ContentPage }) {
  const definition = contentConfig[page];
  const institutional = institutionalPages.includes(page as InstitutionalPage);
  const [activeGroup, setActiveGroup] = useState("");
  const { data: rows } = useSuspenseQuery(adminContentOptions(page));
  const queryClient = useQueryClient();
  const [draft, setDraft] = useState<Draft | null>(null);
  const [removing, setRemoving] = useState<ContentRow | null>(null);
  const [notice, setNotice] = useState("");
  const save = useServerFn(saveContent);
  const remove = useServerFn(deleteContent);
  const refresh = () => refreshContent(queryClient, page);
  const saveMutation = useMutation({
    mutationFn: save,
    onSuccess: async () => {
      await refresh();
      setDraft(null);
      setNotice(
        draft?.section === "pageCopy"
          ? "Textos publicados."
          : draft?.published
            ? draft.restricted
              ? "Disponível no acervo reservado."
              : "Registro publicado. A vitrine pode exigir curadoria."
            : "Registro salvo fora da publicação.",
      );
      requestAnimationFrame(() => document.getElementById("cms-feedback")?.focus());
    },
  });
  const deleteMutation = useMutation({
    mutationFn: remove,
    onSuccess: async () => {
      await refresh();
      setRemoving(null);
      setNotice("Conteúdo excluído.");
    },
  });
  const busy = saveMutation.isPending || deleteMutation.isPending;
  useBlocker({
    disabled: !draft,
    enableBeforeUnload: !!draft,
    shouldBlockFn: () => busy || !window.confirm("Sair e descartar as alterações não salvas?"),
  });
  const cancel = () => {
    if (window.confirm("Descartar a edição atual?")) setDraft(null);
  };
  const begin = (section: string, row?: ContentRow) => {
    saveMutation.reset();
    deleteMutation.reset();
    setNotice("");
    setActiveGroup("");
    const content = row ? recordContent(row) : {};
    if (!row)
      for (const field of definition.sections[section]?.fields ?? []) {
        writeField(
          content,
          field.key,
          field.kind === "lines"
            ? []
            : field.kind === "number"
              ? 5
              : field.kind === "color"
                ? "#009FE3"
                : field.kind === "icon"
                  ? "FaShieldAlt"
                  : field.kind === "style"
                    ? "bg-primary"
                    : "",
        );
      }
    setDraft({
      page,
      section,
      content,
      position:
        row?.position ??
        Math.min(
          100000,
          Math.max(-10, ...rows.filter((r) => r.section === section).map((r) => r.position)) + 10,
        ),
      published: row?.published ?? false,
      restricted: row?.restricted ?? false,
      ...(row ? { id: row.id } : {}),
    });
  };
  const update = (field: ContentField, value: string) => {
    if (!draft) return;
    const content = structuredClone(draft.content);
    writeField(
      content,
      field.key,
      field.kind === "lines" ? value.split("\n") : field.kind === "number" ? Number(value) : value,
    );
    setDraft({ ...draft, content });
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (
      draft &&
      window.confirm(
        draft.published
          ? "Salvar e disponibilizar o conteúdo agora?"
          : "Salvar fora de publicação?",
      )
    )
      saveMutation.mutate({ data: draft });
  };
  const selected = draft ? definition.sections[draft.section] : null;
  return (
    <main className="lf-cms-main container-fluid px-lg-5 py-5">
      <header className="mb-5">
        <span className="lf-badge lf-badge-blue mb-3">
          {institutional ? "Páginas institucionais" : "Gestão de conteúdo"}
        </span>
        {institutional ? (
          <h2 className="h3 fw-bold mt-3">Gerenciar {definition.label}</h2>
        ) : (
          <h1 className="display-6 fw-bold mt-3">Gerenciar {definition.label}</h1>
        )}
        <p className="lead">{definition.description}</p>
        <Link
          to={
            institutional
              ? institutionalPaths[page as InstitutionalPage]
              : page === "servicos"
                ? "/servicos"
                : page === "projetos"
                  ? "/projetos"
                  : "/academy"
          }
          className="btn btn-outline-primary"
        >
          Ver página pública
        </Link>
      </header>
      {!institutional && (
        <p className="alert alert-light border">
          Novos itens começam em rascunho. A ordem menor aparece primeiro em cada bloco. Revise
          afirmações, métricas e referências antes de publicar.
        </p>
      )}
      {page === "projetos" ? (
        <p className="alert alert-primary">
          A vitrine usa fichas revisadas por ID. Publicar um registro não aprova um case. Conteúdo
          de clientes deve permanecer no Workspace. A ficha pública e a autorização exigem revisão
          independente.
        </p>
      ) : (
        <p className="alert alert-primary">
          Em <strong>Textos da página</strong>, você pode editar títulos, introduções e chamadas.
          Salvar aplica os textos imediatamente ao site, sem mudar o visual. Títulos com palavras
          destacadas têm campos separados para preservar a composição.
        </p>
      )}
      {notice && (
        <p id="cms-feedback" tabIndex={-1} className="alert alert-success" role="status">
          {notice}
        </p>
      )}
      {draft?.section === "pageCopy" && (page === "home" || page === "academy") ? (
        <EditorialEditor
          page={page}
          content={draft.content}
          busy={busy}
          error={saveMutation.error?.message ?? ""}
          onCancel={cancel}
          onSave={(values) =>
            saveMutation.mutate({ data: { ...draft, content: { ...draft.content, ...values } } })
          }
        />
      ) : draft && selected ? (
        <section className="card lf-admin-card mb-5" aria-labelledby="content-editor-title">
          <div className="card-body p-4">
            {institutional && (
              <div className="mb-4">
                <label className="form-label fw-semibold" htmlFor="institutional-section">
                  Seção da página
                </label>
                <select
                  id="institutional-section"
                  className="form-select"
                  value={activeGroup || selected.fields[0]?.group || "Geral"}
                  onChange={(e) => setActiveGroup(e.target.value)}
                >
                  {[...new Set(selected.fields.map((f) => f.group || "Geral"))].map((group) => (
                    <option key={group} value={group}>
                      {group}
                    </option>
                  ))}
                </select>
                <p className="small text-muted mt-2">
                  Alterne as seções para revisar os campos. Salvar aplica todas as alterações desta
                  página.
                </p>
              </div>
            )}
            <h2 id="content-editor-title" className="h4 fw-bold">
              {draft.id ? "Editar" : "Novo conteúdo"} · {selected.label}
            </h2>
            <form onSubmit={submit}>
              <fieldset disabled={busy}>
                <div className="row g-3 mt-2">
                  {selected.fields.map((field, index) => {
                    if (
                      institutional &&
                      (field.group || "Geral") !==
                        (activeGroup || selected.fields[0]?.group || "Geral")
                    )
                      return null;
                    if (
                      page === "servicos" &&
                      draft.section === "pageCopy" &&
                      !["text_002", "text_003", "text_004", "text_028", "text_030"].includes(
                        field.key,
                      )
                    )
                      return null;
                    // Preserve legacy values without offering them as visible detail fields.
                    if (
                      draft.section === "areasAtuacaoData" &&
                      ["icone", "metricas", "entregaveis"].includes(field.key)
                    )
                      return null;
                    const raw = readField(draft.content, field.key);
                    const value = Array.isArray(raw) ? raw.join("\n") : String(raw ?? "");
                    const id = `content-${field.key}`;
                    return (
                      <div
                        className={
                          selected.singleton || field.kind === "textarea" || field.kind === "lines"
                            ? "col-12"
                            : "col-12 col-lg-6"
                        }
                        key={field.key}
                      >
                        {field.group && field.group !== selected.fields[index - 1]?.group && (
                          <h3 className="h5 fw-bold border-top pt-4 mt-3">{field.group}</h3>
                        )}
                        <label htmlFor={id} className="form-label fw-semibold">
                          {field.label}
                          {field.required ? " *" : ""}
                        </label>
                        {field.kind === "lines" || field.kind === "textarea" ? (
                          <textarea
                            id={id}
                            className="form-control"
                            rows={4}
                            value={value}
                            required={field.required}
                            onChange={(e) => update(field, e.target.value)}
                          />
                        ) : field.kind === "category" ? (
                          <select
                            id={id}
                            className="form-select"
                            value={value}
                            onChange={(e) => update(field, e.target.value)}
                          >
                            <option value="">Manter classificação anterior</option>
                            {categories.map((c) => (
                              <option key={c}>{c}</option>
                            ))}
                          </select>
                        ) : field.kind === "icon" || field.kind === "style" ? (
                          <select
                            id={id}
                            className="form-select"
                            value={value}
                            onChange={(e) => update(field, e.target.value)}
                          >
                            {(field.kind === "icon" ? iconNames : styleNames).map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                        ) : field.kind === "https" &&
                          /imagem|foto|capa|arquivo/i.test(field.label) ? (
                          <MediaField
                            id={id}
                            hideLabel
                            reserved={draft.restricted ?? false}
                            label={field.label}
                            {...(/arquivo/i.test(field.label) ? {} : { accept: "image/*" })}
                            value={value}
                            onChange={(v) => update(field, v)}
                          />
                        ) : (
                          <input
                            id={id}
                            className="form-control"
                            type={field.kind === "number" ? "number" : "text"}
                            min={field.kind === "number" ? 1 : undefined}
                            max={field.kind === "number" ? 5 : undefined}
                            value={value}
                            required={field.required}
                            onChange={(e) => update(field, e.target.value)}
                          />
                        )}
                        {field.kind === "lines" && (
                          <small className="text-muted">Um item por linha.</small>
                        )}
                      </div>
                    );
                  })}
                  {!selected.singleton && (
                    <div className="col-12 col-lg-6">
                      <label htmlFor="content-order" className="form-label fw-semibold">
                        Ordem de exibição
                      </label>
                      <input
                        id="content-order"
                        className="form-control"
                        type="number"
                        min={0}
                        max={100000}
                        required
                        value={draft.position}
                        onChange={(e) => setDraft({ ...draft, position: Number(e.target.value) })}
                      />
                    </div>
                  )}
                  {!selected.singleton && page !== "servicos" && (
                    <div className="col-12">
                      <div className="form-check">
                        <input
                          id="content-restricted"
                          type="checkbox"
                          className="form-check-input"
                          checked={draft.restricted ?? false}
                          onChange={(e) => setDraft({ ...draft, restricted: e.target.checked })}
                        />
                        <label htmlFor="content-restricted" className="form-check-label">
                          Conteúdo reservado: sai do site público e fica visível só para visitantes
                          convidados, clientes e administradores
                        </label>
                        {draft.restricted && (
                          <p className="small text-muted mt-1 mb-0">
                            Marque “Reservado” antes de enviar os arquivos. Arquivos já publicados
                            na biblioteca do site continuam públicos; reenvie aqui para torná-los
                            privados.
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                  {!selected.singleton && (
                    <div className="col-12">
                      <div className="form-check">
                        <input
                          id="content-published"
                          type="checkbox"
                          className="form-check-input"
                          checked={draft.published}
                          onChange={(e) => setDraft({ ...draft, published: e.target.checked })}
                        />
                        <label htmlFor="content-published" className="form-check-label">
                          Publicado na página pública
                        </label>
                      </div>
                    </div>
                  )}
                </div>
                <div className="d-flex flex-wrap gap-2 mt-4">
                  <button className="btn btn-primary" type="submit">
                    {saveMutation.isPending ? "Salvando…" : "Salvar conteúdo"}
                  </button>
                  <button className="btn btn-outline-secondary" type="button" onClick={cancel}>
                    Cancelar edição
                  </button>
                </div>
              </fieldset>
              {saveMutation.error && (
                <p className="alert alert-danger mt-3" role="alert">
                  {saveMutation.error instanceof Error
                    ? saveMutation.error.message
                    : "Não foi possível salvar."}
                </p>
              )}
            </form>
          </div>
        </section>
      ) : null}
      {removing && (
        <section className="alert alert-danger" aria-labelledby="delete-content-title">
          <h2 id="delete-content-title" className="h5">
            Excluir conteúdo?
          </h2>
          <p>
            {contentTitle(page, removing.section, recordContent(removing))}. Esta ação não pode ser
            desfeita.
          </p>
          <div className="d-flex gap-2">
            <button
              className="btn btn-danger"
              disabled={busy}
              onClick={() => deleteMutation.mutate({ data: { page, id: removing.id } })}
            >
              Confirmar exclusão
            </button>
            <button
              className="btn btn-outline-dark"
              disabled={busy}
              onClick={() => setRemoving(null)}
            >
              Cancelar exclusão
            </button>
          </div>
          {deleteMutation.error && (
            <p role="alert" className="mt-3">
              {deleteMutation.error instanceof Error
                ? deleteMutation.error.message
                : "Não foi possível excluir."}
            </p>
          )}
        </section>
      )}
      {Object.entries(definition.sections)
        .filter(([key]) => !(page === "projetos" && key === "pageCopy"))
        .map(([key, section]) => (
          <section className="mb-5" key={key} aria-label={section.label}>
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">
              <h2 className="h4 fw-bold mb-0">{section.label}</h2>
              {page === "servicos" && ["depoimentos", "processos", "solucoes"].includes(key) && (
                <p>Acervo legado. Sem exibição confirmada na página atual.</p>
              )}
              {!section.singleton && (
                <button
                  type="button"
                  className="btn btn-outline-primary"
                  disabled={busy || draft !== null}
                  onClick={() => begin(key)}
                >
                  Adicionar em {section.label}
                </button>
              )}
            </div>
            <div className="list-group">
              {rows
                .filter((row) => row.section === key)
                .map((row) => (
                  <article
                    key={row.id}
                    data-testid={`content-row-${row.id}`}
                    className="list-group-item lf-cms-row"
                  >
                    <div className="lf-cms-row-copy">
                      <h3 className="h6 fw-bold mb-2">
                        {contentTitle(page, key, recordContent(row))}
                      </h3>
                      <span className={`badge ${row.published ? "bg-success" : "bg-secondary"}`}>
                        {row.published ? "Publicado" : "Rascunho"}
                      </span>
                      {row.restricted && <span className="badge bg-dark ms-2">Reservado</span>}
                      {!section.singleton && (
                        <span className="small text-muted ms-3">Ordem: {row.position}</span>
                      )}
                    </div>
                    <div className="d-flex gap-2">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-primary"
                        disabled={busy || draft !== null}
                        onClick={() => begin(key, row)}
                        aria-label={`Editar ${contentTitle(page, key, recordContent(row))}`}
                      >
                        Editar
                      </button>
                      {!section.singleton && (
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger"
                          disabled={busy || draft !== null}
                          onClick={() => {
                            deleteMutation.reset();
                            setRemoving(row);
                            setNotice("");
                          }}
                          aria-label={`Excluir ${contentTitle(page, key, recordContent(row))}`}
                        >
                          Excluir
                        </button>
                      )}
                    </div>
                  </article>
                ))}
              {!rows.some((row) => row.section === key) && (
                <p className="list-group-item text-muted mb-0">Nenhum conteúdo neste bloco.</p>
              )}
            </div>
          </section>
        ))}
    </main>
  );
}
