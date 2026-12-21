import { useEffect, useReducer, useRef, useState, type DragEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  FileText,
  Flag,
  Globe2,
  Highlighter,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import "./guided-round.css";

type Tool = "inspect" | "highlight" | "align";
type Target = "portal" | "notice";
type Board = {
  turns: number;
  verified: boolean;
  aligned: boolean;
  visited: Target[];
  highlights: Target[];
  note: string;
};
type Action = { type: "play"; tool: Tool; target: Target } | { type: "reset" };
const initial: Board = {
  turns: 3,
  verified: false,
  aligned: false,
  visited: [],
  highlights: [],
  note: "Selecione uma ferramenta e aplique no Portal ou no Edital.",
};
const tools = [
  { id: "inspect", label: "Investigar", Icon: Search, marker: "01" },
  { id: "highlight", label: "Destacar", Icon: Highlighter, marker: "02" },
  { id: "align", label: "Alinhar", Icon: SlidersHorizontal, marker: "03" },
] as const;
const sources = { portal: "Portal", notice: "Edital" } as const;

function play(s: Board, a: Action): Board {
  if (a.type === "reset") return initial;
  if (!s.turns || s.aligned) return s;
  const { target, tool } = a;
  if (tool === "inspect") {
    if (s.visited.includes(target))
      return { ...s, note: "Fonte já investigada. Escolha outra jogada." };
    return {
      ...s,
      visited: [...s.visited, target],
      turns: s.turns - 1,
      verified: s.verified || target === "notice",
      note:
        target === "notice"
          ? "Prazo oficial confirmado: 21 AGO."
          : "O Portal mostra 18 AGO, mas não é a fonte oficial.",
    };
  }
  if (tool === "highlight") {
    if (s.highlights.includes(target)) return { ...s, note: "Este prazo já está em destaque." };
    return {
      ...s,
      turns: s.turns - 1,
      highlights: [...s.highlights, target],
      note: "Ficou mais fácil ler. As datas ainda divergem.",
    };
  }
  if (!s.verified)
    return { ...s, note: "Falta confirmar a data na fonte oficial. Nenhuma ação gasta." };
  if (target !== "portal")
    return { ...s, note: "A data do Edital está correta. Atualize a outra fonte." };
  return {
    ...s,
    turns: s.turns - 1,
    aligned: true,
    note: "Agora as duas fontes concordam. Marina pode seguir.",
  };
}

function Scene({ state }: { state: "blocked" | "ready" | "open" }) {
  return (
    <svg
      className="je-scene-art"
      viewBox="0 0 920 460"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="je-night" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#182543" />
          <stop offset="1" stopColor="#0b1330" />
        </linearGradient>
        <linearGradient id="je-lake" x2="1" y2="1">
          <stop stopColor="#283575" />
          <stop offset="1" stopColor="#160f37" />
        </linearGradient>
        <linearGradient id="je-halo" x2="0" y2="1">
          <stop stopColor="#6b7afe" stopOpacity=".28" />
          <stop offset="1" stopColor="#191d43" stopOpacity="0" />
        </linearGradient>
        <pattern id="je-grid" width="30" height="30" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="#8d9eda" opacity=".19" />
        </pattern>
        <pattern
          id="je-barrier-stripes"
          width="16"
          height="12"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(30)"
        >
          <rect width="16" height="12" fill="#f69b64" />
          <path d="M2 0v12M10 0v12" stroke="#4c3051" strokeWidth="4" />
        </pattern>
      </defs>
      <path fill="url(#je-night)" d="M0 0h920v460H0z" />
      <path fill="url(#je-grid)" d="M0 0h920v460H0z" />
      <circle cx="468" cy="71" r="141" fill="url(#je-halo)" />
      <path
        fill="#212c55"
        d="m0 210 135-65 106 18 89-56 67 44 68-58 65 56 91-39 80 71 89-27 130 77v170H0Z"
      />
      <path fill="#24385c" d="m0 270 170-76 92 56 94-38 80 43 87-19 96-47 152 59 149-10v175H0Z" />
      <path
        fill="url(#je-lake)"
        d="M0 319c165-34 196-24 316 11s206 38 289 9c121-42 220-27 315-9v130H0Z"
      />
      <path
        d="M0 359q110-26 210 4m550 2q85-18 160 2M20 396q81-10 138 3m523-4q132-32 222 0"
        stroke="#8995fa"
        strokeOpacity=".24"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M165 337q81-20 167-33l88-11 104 7q95 2 148-39l57-31"
        stroke="#080d22"
        strokeWidth="45"
        strokeLinecap="round"
        fill="none"
      />
      <path
        className="je-route-line"
        d="M165 328q81-20 167-33l88-11 104 7q95 2 148-39l57-31"
        strokeWidth="32"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M165 328q81-20 167-33l88-11 104 7q95 2 148-39l57-31"
        stroke="#e1e8fa"
        strokeOpacity=".8"
        strokeWidth="2"
        strokeDasharray="4 10"
        strokeLinecap="round"
        fill="none"
      />
      <g fill="#141f40" stroke="#8ba1ff" strokeWidth="2">
        <circle cx="171" cy="327" r="7" />
        <circle cx="305" cy="300" r="6" />
        <circle cx="514" cy="288" r="6" />
        <circle cx="618" cy="279" r="6" />
      </g>
      <g transform="translate(684 101)">
        <path d="M0 109 47 84l52 25-52 32Z" fill="#0a1029" opacity=".85" />
        <path
          d="M12 105V54l36-24 38 24v51l-38 24Z"
          fill="#2d4884"
          stroke="#a1b1ff"
          strokeWidth="2"
        />
        <path d="M13 55l35 20 38-21m-38 21v53" stroke="#8595ed" fill="none" strokeWidth="2" />
        <path d="m12 54 36-26 38 26-38 21Z" fill="#6475d3" />
        <path d="M55 91l13-7v28l-13 8Z" fill="#9bf0cd" />
        <path d="m24 69 13 8v13l-13-8Z" fill="#b5c3ff" />
        <path d="M48 29V0m0 1 26 7-26 9" stroke="#ffca8c" fill="#ffca8c" strokeWidth="2" />
        <ellipse cx="48" cy="132" rx="25" ry="5" className="je-gate-light" />
      </g>
      <g className="je-lock-scenery" transform="translate(437 278)">
        <ellipse cy="16" rx="37" ry="11" fill="#fd9b62" opacity=".25" />
        <path d="M-23 17v-39m46 39v-39" stroke="#191431" strokeWidth="8" strokeLinecap="round" />
        <rect x="-33" y="-21" width="66" height="12" rx="3" fill="url(#je-barrier-stripes)" />
        <path d="M0-25v-13" stroke="#ffb975" strokeWidth="2" />
        <circle cy="-49" r="11" fill="#ffbd7f" />
        <path d="M0-54v6m0 4v1" stroke="#422744" strokeWidth="2" strokeLinecap="round" />
      </g>
      <g className="je-token" data-state={state}>
        <ellipse cy="9" rx="26" ry="9" fill="#090e28" opacity=".8" />
        <ellipse cy="5" rx="23" ry="8" fill="#bfa6ff" />
        <ellipse cy="2" rx="23" ry="8" fill="#38295c" stroke="#f0dcff" strokeWidth="1.5" />
        <path d="M-8-23v21m14-21 3 20" stroke="#e2c8ff" strokeWidth="5" strokeLinecap="round" />
        <path
          d="M-12-25q0-22 14-22 12 0 12 22v12l-24 1Z"
          fill="#b99cff"
          stroke="#3b2d64"
          strokeWidth="2"
        />
        <path d="M-15-28q-8-2-8-10 0-8 12-8v21Z" fill="#ff9e74" />
        <circle cy="-49" r="12" fill="#f7c19c" />
        <path d="M-12-47q-5-19 10-20 17-1 15 14l-8-4-16 7Z" fill="#2f2353" />
        <path d="M9-41l8 11" stroke="#f7c19c" strokeWidth="3" strokeLinecap="round" />
        <path d="M17-39l10 1-2 14-9-1Z" fill="#182849" stroke="#9cedd2" strokeWidth="1.5" />
      </g>
      <g className="je-sparks" stroke="#9fffc8" fill="none" strokeWidth="2">
        <path d="M654 184v-16m-8 8h16m150 8v-13m-7 6h14m-51-36v-16m-8 8h16" />
      </g>
      <path
        d="M76 179h45m-24 15h16m666-89h33m-12-13h36"
        stroke="#9eaded"
        strokeOpacity=".4"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function GuidedRound({
  onExit,
  onContinue,
}: {
  onExit: () => void;
  onContinue: () => void;
}) {
  const [board, dispatch] = useReducer(play, initial);
  const [selected, select] = useState<Tool | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const firstTool = useRef<HTMLButtonElement>(null);
  const replay = useRef<HTMLButtonElement>(null);
  const portalTarget = useRef<HTMLButtonElement>(null);
  const ended = board.aligned || board.turns === 0;

  useEffect(() => {
    heading.current?.focus();
  }, []);
  useEffect(() => {
    if (ended) replay.current?.focus();
  }, [ended]);
  function apply(target: Target, tool = selected) {
    if (tool && !ended) dispatch({ type: "play", tool, target });
  }
  function drop(e: DragEvent<HTMLButtonElement>, target: Target) {
    e.preventDefault();
    const id = e.dataTransfer.getData("text/plain");
    if (tools.some((t) => t.id === id)) apply(target, id as Tool);
  }
  function reset() {
    dispatch({ type: "reset" });
    select(null);
    requestAnimationFrame(() => firstTool.current?.focus());
  }

  return (
    <section className="je-micro" aria-labelledby="je-micro-title">
      <div className="je-micro-top">
        <button type="button" className="je-micro-exit" onClick={onExit}>
          <ArrowLeft size={17} aria-hidden="true" /> Voltar ao portal do jogo
        </button>
        <span>JORNADA DA EXPERIÊNCIA · PRÓLOGO 01</span>
      </div>
      <div className="je-micro-heading">
        <div>
          <p className="je-micro-eyebrow">TERRITÓRIO / DESCOBERTA</p>
          <h1 id="je-micro-title" tabIndex={-1} ref={heading}>
            O prazo perdido<span aria-hidden="true">.</span>
          </h1>
          <p>Ajude Marina a atravessar o campus da matrícula.</p>
        </div>
        <div className="je-micro-budget" aria-label={`${board.turns} de 3 ações restantes`}>
          <span aria-hidden="true">
            AÇÕES <b>{board.turns}/3</b>
          </span>
          <div aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <i key={i} data-spent={i >= board.turns} />
            ))}
          </div>
        </div>
      </div>
      <div className="je-scene" data-open={board.aligned} data-pick={Boolean(selected && !ended)}>
        <Scene state={board.aligned ? "open" : board.verified ? "ready" : "blocked"} />
        <span className="je-map-caption je-map-start">
          <Globe2 size={13} aria-hidden="true" /> AQUI · MARINA
        </span>
        <span className="je-map-caption je-map-end">
          <Flag size={13} aria-hidden="true" /> DESTINO · MATRÍCULA
        </span>
        <div className="je-micro-sources" aria-label="Fontes de prazo">
          {(["portal", "notice"] as const).map((id) => {
            const Icon = id === "portal" ? Globe2 : FileText;
            const date = id === "notice" || board.aligned ? "21" : "18";
            const stamp =
              id === "notice"
                ? board.verified
                  ? "Verificado"
                  : "Fonte oficial"
                : board.aligned
                  ? "Sincronizado"
                  : board.visited.includes(id)
                    ? "Desatualizado"
                    : "Data publicada";
            return (
              <button
                key={id}
                ref={id === "portal" ? portalTarget : undefined}
                type="button"
                className="je-source"
                data-target={id}
                data-highlight={board.highlights.includes(id)}
                disabled={!selected || ended}
                aria-label={`${sources[id]}, ${date} de agosto, ${stamp}`}
                onClick={() => apply(id)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => drop(e, id)}
              >
                <span className="je-source-label">
                  <Icon size={15} aria-hidden="true" /> {sources[id]}
                </span>
                <span className="je-source-date">
                  {date}
                  <small>AGO</small>
                </span>
                <span className="je-source-stamp">
                  {(board.aligned || (id === "notice" && board.verified)) && (
                    <Check size={14} aria-hidden="true" />
                  )}
                  {stamp}
                </span>
              </button>
            );
          })}
        </div>
        <div className="je-gate-status" data-open={board.aligned}>
          {board.aligned ? "Caminho liberado" : "Travessia bloqueada"}
        </div>
      </div>
      <div className="je-micro-controls">
        {!ended && (
          <div className="je-micro-toolbelt" role="group" aria-label="Ferramentas">
            {tools.map(({ id, label, Icon, marker }, i) => (
              <button
                key={id}
                type="button"
                draggable
                ref={i === 0 ? firstTool : undefined}
                aria-pressed={selected === id}
                onClick={(e) => {
                  const next = selected === id ? null : id;
                  select(next);
                  if (next && e.detail === 0)
                    requestAnimationFrame(() => portalTarget.current?.focus());
                }}
                onDragStart={(e) => {
                  select(id);
                  e.dataTransfer.setData("text/plain", id);
                  e.dataTransfer.effectAllowed = "copy";
                }}
              >
                <Icon aria-hidden="true" size={22} />
                <b>{label}</b>
                <span aria-hidden="true">{marker}</span>
              </button>
            ))}
          </div>
        )}
        <div className="je-micro-feedback">
          <p role="status" aria-atomic="true">
            {ended && (
              <strong>{board.aligned ? "Marina atravessou. " : "Ações esgotadas. "}</strong>
            )}
            {board.note}
          </p>
          <div className="je-micro-actions">
            <button ref={replay} type="button" onClick={reset}>
              <RotateCcw size={16} aria-hidden="true" /> Recomeçar
            </button>
            {ended && (
              <button type="button" className="je-primary" onClick={onContinue}>
                Ir para a jornada completa <ArrowRight size={17} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
        <details>
          <summary>Sobre a cena</summary>
          <p>
            Situação fictícia. Melhorar a leitura de uma data não corrige uma contradição entre duas
            fontes. Em um projeto real, teste com pessoas se elas encontram e entendem o mesmo prazo
            em ambas.
          </p>
        </details>
      </div>
    </section>
  );
}
