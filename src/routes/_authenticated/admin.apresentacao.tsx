import { useEffect, useState } from "react";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { SlideView } from "@/components/portal/SlideView";
import { deckOptions, saveDeck } from "@/lib/portal.functions";
import type { Slide } from "@/lib/portal-validation";

export const Route = createFileRoute("/_authenticated/admin/apresentacao")({
  loader: ({ context }) => context.queryClient.ensureQueryData(deckOptions),
  head: () => ({ meta: [{ title: "Apresentação | Administração LeFul" }, { name: "robots", content: "noindex, nofollow" }] }),
  component: SlidesEditor,
});

const palette = ["#1E2229", "#EB5F2C", "#0B6FA4", "#FFFFFF", "#FFF4EE", "#EEF6FB"];
const shapeLabels = { triangle: "Triângulo", circle: "Círculo", grid: "Grid técnico", dots: "Pontos" } as const;
let seq = 0;
const newId = () => `s${Date.now().toString(36)}${(seq++).toString(36)}`;
const blank = (over: Partial<Slide> = {}): Slide => ({ id: newId(), title: "Novo slide", body: "<p>Escreva aqui.</p>", bg: "#1E2229", fg: "#FFFFFF", imageUrl: "", videoUrl: "", shapes: ["grid"], layout: "left", ...over });
const starter = (): Slide[] => [
  blank({ title: "LeFul Design House", body: "<p>Casa de projetos que une <b>Design</b>, <b>Tecnologia</b> e <b>Educação</b>.</p>", shapes: ["grid", "triangle", "circle"], layout: "center" }),
  blank({ title: "Três frentes, um princípio", body: "<ul><li>Design estratégico e de marca</li><li>Tecnologia e experiências digitais</li><li>Educação e gestão do conhecimento</li></ul><p>Acessibilidade em tudo o que fazemos.</p>", bg: "#FFFFFF", fg: "#1E2229", shapes: ["dots", "triangle"] }),
  blank({ title: "Como trabalhamos", body: "<ol><li>Imersão</li><li>Conceito</li><li>Desenvolvimento</li><li>Experiência</li></ol>", bg: "#0B6FA4", shapes: ["grid", "circle"] }),
  blank({ title: "Vamos criar juntos", body: "<p>contato@leful.com.br</p>", bg: "#EB5F2C", shapes: ["triangle"], layout: "center" }),
];

function SlidesEditor() {
  const { data } = useSuspenseQuery(deckOptions);
  const qc = useQueryClient();
  const save = useServerFn(saveDeck);
  const [title, setTitle] = useState(data.title);
  const [slides, setSlides] = useState<Slide[]>(data.slides.length ? data.slides : starter());
  const [idx, setIdx] = useState(0);
  const [presenting, setPresenting] = useState(false);
  const [status, setStatus] = useState("");
  const cur = slides[Math.min(idx, slides.length - 1)];

  const patch = (p: Partial<Slide>) => setSlides((all) => all.map((s, i) => (i === idx ? { ...s, ...p } : s)));
  const move = (d: -1 | 1) => setSlides((all) => { const j = idx + d; if (j < 0 || j >= all.length) return all; const c = [...all]; [c[idx], c[j]] = [c[j]!, c[idx]!]; setIdx(j); return c; });
  const fmt = (cmd: string, val?: string) => document.execCommand(cmd, false, val);

  useEffect(() => {
    if (!presenting) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setPresenting(false); void document.exitFullscreen?.().catch(() => {}); }
      if (["ArrowRight", "PageDown", " "].includes(e.key)) setIdx((i) => Math.min(i + 1, slides.length - 1));
      if (["ArrowLeft", "PageUp"].includes(e.key)) setIdx((i) => Math.max(i - 1, 0));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [presenting, slides.length]);

  async function persist() {
    setStatus("Salvando…");
    try { await save({ data: { id: data.id, title, slides } }); await qc.invalidateQueries({ queryKey: deckOptions.queryKey }); setStatus("Apresentação salva."); }
    catch (e) { setStatus(e instanceof Error ? e.message : "Não foi possível salvar."); }
  }
  function present() { setPresenting(true); void document.documentElement.requestFullscreen?.().catch(() => {}); }

  if (!cur) return <main className="p-5"><button className="btn lf-btn-orange" onClick={() => setSlides([blank()])}>Criar primeiro slide</button></main>;

  if (presenting) return (
    <div className="lf-present" role="dialog" aria-label="Modo apresentação" onClick={() => setIdx((i) => Math.min(i + 1, slides.length - 1))}>
      <SlideView slide={cur} />
      <p className="position-fixed bottom-0 end-0 m-3 small text-white-50">{idx + 1} / {slides.length} · Esc para sair</p>
    </div>
  );

  return (
    <main className="p-3 p-lg-4">
      <h1 className="h2 mb-4">Apresentação LeFul</h1>
      <div className="d-flex flex-wrap gap-2 align-items-center mb-3">
        <label htmlFor="deck-title" className="visually-hidden">Título da apresentação</label>
        <input id="deck-title" className="form-control w-auto flex-grow-1 fw-bold" value={title} onChange={(e) => setTitle(e.target.value)} />
        <button className="btn btn-outline-secondary" onClick={() => { setSlides((a) => [...a.slice(0, idx + 1), blank(), ...a.slice(idx + 1)]); setIdx(idx + 1); }}>+ Novo slide</button>
        <button className="btn btn-outline-secondary" onClick={() => { setSlides((a) => [...a.slice(0, idx + 1), { ...cur, id: newId() }, ...a.slice(idx + 1)]); setIdx(idx + 1); }}>Duplicar</button>
        <button className="btn btn-outline-danger" disabled={slides.length < 2} onClick={() => { setSlides((a) => a.filter((_, i) => i !== idx)); setIdx(Math.max(0, idx - 1)); }}>Excluir</button>
        <button className="btn btn-primary" onClick={() => void persist()}>Salvar</button>
        <button className="btn lf-btn-orange" onClick={present}>▶ Apresentar</button>
      </div>
      {status && <p role="status" className="small">{status}</p>}
      <div className="lf-slides">
        <nav aria-label="Slides">
          {slides.map((s, i) => (
            <button key={s.id} type="button" className="lf-slide-thumb" aria-current={i === idx} style={{ background: s.bg, color: s.fg }} onClick={() => setIdx(i)}>
              <strong>{i + 1}. {s.title}</strong>
            </button>
          ))}
          <div className="d-flex gap-1"><button className="btn btn-sm btn-outline-secondary flex-fill" onClick={() => move(-1)} aria-label="Mover slide para cima">↑</button><button className="btn btn-sm btn-outline-secondary flex-fill" onClick={() => move(1)} aria-label="Mover slide para baixo">↓</button></div>
        </nav>
        <div>
          <div className="btn-toolbar gap-1 mb-2" role="toolbar" aria-label="Formatação do texto">
            {([["bold", "N"], ["italic", "I"], ["underline", "S"], ["strikeThrough", "R"]] as const).map(([c, l]) => <button key={c} type="button" className="btn btn-sm btn-light" onMouseDown={(e) => { e.preventDefault(); fmt(c); }} title={c}>{l}</button>)}
            <button type="button" className="btn btn-sm btn-light" onMouseDown={(e) => { e.preventDefault(); fmt("formatBlock", "h3"); }}>Subtítulo</button>
            <button type="button" className="btn btn-sm btn-light" onMouseDown={(e) => { e.preventDefault(); fmt("formatBlock", "p"); }}>Parágrafo</button>
            <button type="button" className="btn btn-sm btn-light" onMouseDown={(e) => { e.preventDefault(); fmt("insertUnorderedList"); }}>• Lista</button>
            <button type="button" className="btn btn-sm btn-light" onMouseDown={(e) => { e.preventDefault(); fmt("insertOrderedList"); }}>1. Lista</button>
            {(["justifyLeft", "justifyCenter", "justifyRight"] as const).map((c, i) => <button key={c} type="button" className="btn btn-sm btn-light" onMouseDown={(e) => { e.preventDefault(); fmt(c); }}>{["⟸", "≡", "⟹"][i]}</button>)}
            <select className="form-select form-select-sm w-auto" aria-label="Tamanho do texto" onChange={(e) => { fmt("fontSize", e.target.value); e.target.value = ""; }} defaultValue=""><option value="">Tamanho</option><option value="2">Pequeno</option><option value="3">Normal</option><option value="5">Grande</option><option value="7">Enorme</option></select>
            {palette.map((c) => <button key={c} type="button" className="btn btn-sm border" style={{ background: c, width: 28 }} aria-label={`Cor do texto ${c}`} onMouseDown={(e) => { e.preventDefault(); fmt("foreColor", c); }} />)}
            <button type="button" className="btn btn-sm btn-light" onMouseDown={(e) => { e.preventDefault(); fmt("removeFormat"); }}>Limpar</button>
          </div>
          <SlideView key={cur.id} slide={cur} editable onBody={(body) => patch({ body })} />
          <p className="small text-muted mt-2">Clique no texto do slide para editar e use a barra acima para formatar.</p>
        </div>
        <aside aria-label="Propriedades do slide">
          <label className="form-label small" htmlFor="sl-title">Título</label>
          <textarea id="sl-title" className="form-control mb-3" rows={2} value={cur.title} onChange={(e) => patch({ title: e.target.value })} />
          <fieldset className="mb-3"><legend className="small">Fundo</legend>
            <div className="d-flex flex-wrap gap-1">{palette.map((c) => <button key={c} type="button" className="btn border" style={{ background: c, width: 30, height: 30 }} aria-label={`Fundo ${c}`} aria-pressed={cur.bg === c} onClick={() => patch({ bg: c, fg: ["#FFFFFF", "#FFF4EE", "#EEF6FB"].includes(c) ? "#1E2229" : "#FFFFFF" })} />)}
              <input type="color" aria-label="Fundo personalizado" value={cur.bg.toLowerCase()} onChange={(e) => patch({ bg: e.target.value })} /></div>
          </fieldset>
          <label className="form-label small" htmlFor="sl-fg">Cor do título</label>
          <input id="sl-fg" type="color" className="form-control form-control-color mb-3" value={cur.fg.toLowerCase()} onChange={(e) => patch({ fg: e.target.value })} />
          <fieldset className="mb-3"><legend className="small">Grafismos LeFul</legend>
            {(Object.keys(shapeLabels) as (keyof typeof shapeLabels)[]).map((s) => (
              <div className="form-check" key={s}><input className="form-check-input" type="checkbox" id={`sh-${s}`} checked={cur.shapes.includes(s)} onChange={() => patch({ shapes: cur.shapes.includes(s) ? cur.shapes.filter((x) => x !== s) : [...cur.shapes, s] })} /><label className="form-check-label" htmlFor={`sh-${s}`}>{shapeLabels[s]}</label></div>
            ))}
          </fieldset>
          <label className="form-label small" htmlFor="sl-layout">Alinhamento</label>
          <select id="sl-layout" className="form-select mb-3" value={cur.layout} onChange={(e) => patch({ layout: e.target.value === "center" ? "center" : "left" })}><option value="left">À esquerda</option><option value="center">Centralizado</option></select>
          <label className="form-label small" htmlFor="sl-img">Imagem (endereço https)</label>
          <input id="sl-img" className="form-control mb-3" placeholder="https://…" value={cur.imageUrl} onChange={(e) => patch({ imageUrl: e.target.value.trim() })} />
          <label className="form-label small" htmlFor="sl-vid">Vídeo (YouTube, Vimeo ou .mp4)</label>
          <input id="sl-vid" className="form-control mb-3" placeholder="https://youtube.com/…" value={cur.videoUrl} onChange={(e) => patch({ videoUrl: e.target.value.trim() })} />
        </aside>
      </div>
    </main>
  );
}
