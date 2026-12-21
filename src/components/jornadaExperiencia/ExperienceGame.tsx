import { Lab } from "./Lab";
import { Session } from "./observation";
import { abilities, phases } from "./presentation";
import { useState, useEffect, useRef } from "react";
import {
  FlaskConical,
  BookOpen,
  Maximize2,
  Minimize2,
  Compass,
  Layers,
  Settings2,
  ArrowLeft,
  Flag,
  Save,
  Play,
  UserRound,
  Pentagon,
} from "lucide-react";
import {
  catalog,
  mission,
  start,
  reduce,
  available,
  view,
  report,
  modes,
  reservation,
  type Mode,
  type State,
  type Action,
} from "@/lib/jornadaExperiencia";
import { GameArena } from "./GameArena";
import { GuidedRound } from "./GuidedRound";
import { Board } from "./art";
import { Tutorial, Manual, Library, Modal, Goal, Next } from "./Resources";
import { Report } from "./Report";
import { loadGame, saveGame, clearGame } from "./storage";
import "./jornada-experiencia.css";

const pages = ["Portal", "Missões", "Configuração", "Briefing", "Jogo"] as const;
export function ExperienceGame() {
  const [page, go] = useState(0),
    [panel, open] = useState(""),
    [game, setGame] = useState<State | null>(null),
    [message, notice] = useState(""),
    [error, fail] = useState(""),
    [loading, wait] = useState(true);
  const [persona, person] = useState(catalog.personas[0]!),
    [role, job] = useState(catalog.roles[0]!),
    [mode, change] = useState<Mode>("Desafio"),
    [motion, limit] = useState(false),
    [seed, chooseSeed] = useState("");
  const [invalid, mark] = useState(false);
  const root = useRef<HTMLElement>(null);
  const playing = page === 4 && game;
  const [focused, setFocused] = useState(false);
  const [guided, setGuided] = useState(false);
  const guidedEntry = useRef<HTMLButtonElement>(null);
  const restoreGuidedFocus = useRef(false);
  useEffect(() => {
    if (!guided && page === 0 && restoreGuidedFocus.current) {
      restoreGuidedFocus.current = false;
      guidedEntry.current?.focus();
    }
  }, [guided, page]);
  const toggle = useRef<HTMLButtonElement>(null);
  const wasImmersive = useRef(false);
  const immersive = Boolean(playing && focused);
  useEffect(() => {
    if (wasImmersive.current && !immersive && toggle.current) {
      toggle.current.focus({ preventScroll: true });
      toggle.current.scrollIntoView({ block: "center", behavior: "instant" });
    }
    wasImmersive.current = immersive;
    if (!immersive) return;
    root.current?.scrollIntoView({ block: "start", behavior: "instant" });
    function escape(event: KeyboardEvent) {
      if (
        event.key !== "Escape" ||
        event.defaultPrevented ||
        event.repeat ||
        root.current?.querySelector("dialog[open]")
      )
        return;
      setFocused(false);
    }
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [immersive]);
  const [session, setSession] = useState<Session | null>(null);
  const previous = useRef({ panel, immersive });
  useEffect(() => {
    const prev = previous.current;
    if (prev.immersive !== immersive) session?.log(immersive ? "imersao_on" : "imersao_off");
    if (prev.panel !== panel) {
      if (prev.panel === "Tutorial") session?.log("fim_tutorial");
      if (panel === "Tutorial") session?.log("tutorial");
      if (panel === "Manual") session?.log("manual");
      if (panel === "Biblioteca de cartas") session?.log("biblioteca");
    }
    previous.current = { panel, immersive };
  }, [session, panel, immersive]);
  useEffect(() => {
    if (!session) return;
    const visibility = () => session.log(document.hidden ? "ocultar" : "mostrar");
    document.addEventListener("visibilitychange", visibility);
    return () => document.removeEventListener("visibilitychange", visibility);
  }, [session]);
  const detail = (id: string) => session?.log("detalhe", id);
  const phase = playing ? game.phase : null;
  useEffect(() => {
    let live = true;
    loadGame()
      .then((g) => {
        if (live) setGame(g);
      })
      .catch((e) => {
        if (live) {
          mark(true);
          fail(e instanceof Error ? e.message : "Não foi possível restaurar o progresso.");
        }
      })
      .finally(() => {
        if (live) wait(false);
      });
    return () => {
      live = false;
    };
  }, []);
  useEffect(() => {
    if (!page) return;
    const node = root.current?.querySelector<HTMLElement>(
      phase && phase !== "FINISHED" ? "#je-turn" : "h1",
    );
    if (node) {
      node.tabIndex = -1;
      node.focus({ preventScroll: true });
      if (phase === "SITUATION" || !phase || phase === "FINISHED")
        root.current?.scrollIntoView({ block: "start" });
      else if (root.current?.dataset["immersive"])
        node.closest(".je-play")?.scrollIntoView({ block: "start", behavior: "instant" });
      else node.scrollIntoView({ block: "nearest" });
    }
  }, [page, phase]);
  function save(g: State) {
    notice("Salvando…");
    saveGame(g)
      .then((done) => {
        if (done) session?.save(g.id);
        if (done) notice("Salvo neste navegador");
      })
      .catch(() => {
        notice("");
        fail(
          "Não foi possível salvar. Verifique a permissão de armazenamento e use HTTPS ou localhost. A partida continua nesta aba.",
        );
      });
  }
  function commit(g: State) {
    fail("");
    setGame(g);
    save(g);
  }
  function begin() {
    if (
      (game || invalid) &&
      !window.confirm("Substituir a partida armazenada por uma nova jornada?")
    )
      return;
    try {
      const next = start(
        {
          id: crypto.randomUUID?.() ?? "local-" + Date.now(),
          persona: persona.id,
          role: role.id,
          seed: seed ? Number(seed) : crypto.getRandomValues(new Uint32Array(1))[0] || 1,
        },
        mode,
      );
      session?.enter(next);
      commit(next);
      mark(false);
      go(4);
    } catch {
      fail("Confira a semente nas configurações. Use um inteiro de 1 a 4294967295.");
    }
  }
  function send(a: Action) {
    if (!game) return;
    try {
      const next = reduce(game, a);
      commit(next);
      session?.action(a, game, next);
    } catch (e) {
      fail(e instanceof Error ? e.message : "Ação inválida.");
    }
  }
  const back = () => {
    setFocused(false);
    if (playing) session?.log("portal");
    go(playing ? 0 : page - 1);
    if (playing) root.current?.focus();
  };
  return (
    <main
      ref={root}
      tabIndex={-1}
      data-immersive={immersive || undefined}
      className={"je-game " + (motion ? "je-reduced" : "")}
    >
      <div className="je-wrap">
        <header className="je-between je-nav je-no-print">
          <div className="je-row je-actions">
            {immersive && (
              <a className="je-brand" href="/" aria-label="Página inicial da LeFul">
                <Pentagon size={20} />
                LeFul
              </a>
            )}
            {page ? (
              <button onClick={back}>
                <ArrowLeft size={17} />
                {playing ? "Portal" : pages[page - 1]}
              </button>
            ) : (
              <span className="je-label">
                <Pentagon aria-label="Símbolo provisório da Jornada" size={18} /> LeFul Academy
              </span>
            )}
            {playing && (
              <button
                className="je-focus"
                ref={toggle}
                aria-pressed={immersive}
                aria-label="Focar na arena"
                title={
                  immersive
                    ? "Voltar à visualização institucional (Esc)"
                    : "Recolher cabeçalho e rodapé do portal"
                }
                onClick={() => setFocused(!immersive)}
              >
                {immersive ? <Minimize2 size={17} /> : <Maximize2 size={17} />}Focar na arena
              </button>
            )}
          </div>
          <div className="je-row je-tools">
            {playing && (
              <button onClick={() => save(game)} aria-label="Salvar partida">
                <Save size={18} />
                <span>Salvar</span>
              </button>
            )}
            <button onClick={() => open("Tutorial")} aria-label="Tutorial">
              <Compass />
              <span>Tutorial</span>
            </button>
            <button onClick={() => open("Manual")} aria-label="Manual">
              <BookOpen size={18} />
              <span>Manual</span>
            </button>
            <button onClick={() => open("Biblioteca de cartas")} aria-label="Biblioteca de cartas">
              <Layers size={18} />
              <span>Biblioteca</span>
            </button>
            <button
              className="je-lab-toggle"
              aria-label={session?.active ? "Observando" : session ? "Avaliação" : "Laboratório"}
              onClick={() => open("Laboratório de Experiência")}
            >
              {session?.active ? (
                "Observando"
              ) : (
                <>
                  <FlaskConical size={18} />
                  <span>{session ? "Avaliação" : "Laboratório"}</span>
                </>
              )}
            </button>
            <button onClick={() => open("Configurações")} aria-label="Configurações">
              <Settings2 size={19} />
            </button>
          </div>
        </header>
        <span className="je-sr" role="status" aria-atomic="true">
          {playing &&
            (immersive
              ? "Modo imersivo ativado. Pressione Escape para voltar à visualização institucional."
              : "Visualização institucional ativa.")}
        </span>
        <div className="je-save je-no-print" role="status">
          {playing && message}
        </div>
        {error && <p role="alert">{error}</p>}
        {guided && (
          <GuidedRound
            onExit={() => {
              restoreGuidedFocus.current = true;
              setGuided(false);
            }}
            onContinue={() => {
              setGuided(false);
              go(1);
            }}
          />
        )}
        {page === 0 && !guided && (
          <>
            <div className="je-hero">
              <div>
                <div className="je-label">
                  <span className="je-line" /> Jogo de estratégia em UX
                </div>
                <h1>
                  Jornada da <br />
                  <em>Experiência</em>
                </h1>
                <h2>Cada decisão transforma uma experiência.</h2>
                <p>
                  Investigue pistas, combine cartas e remova barreiras em uma jornada por seis
                  territórios da experiência de uso.
                </p>
                <div className="je-row">
                  <button
                    type="button"
                    ref={guidedEntry}
                    className={game ? "" : "je-primary"}
                    onClick={() => setGuided(true)}
                  >
                    Experimentar uma rodada
                  </button>
                  {game && (
                    <button
                      className="je-primary"
                      onClick={() => {
                        session?.enter(game!, true);
                        go(4);
                      }}
                    >
                      <Play size={19} />
                      {game.phase === "FINISHED" ? "Ver relatório" : "Continuar partida"}
                    </button>
                  )}
                  <button disabled={loading} onClick={() => go(1)}>
                    Iniciar jornada <Play size={19} fill="currentColor" />
                  </button>
                </div>
              </div>
              <Board />
            </div>
            <div className="je-mission je-between">
              <div className="je-row">
                <Flag size={38} />
                <div>
                  <div className="je-label">Missão disponível · {mission.id}</div>
                  <h3>{mission.title}</h3>
                </div>
              </div>
              <div className="je-row">
                <span>
                  <UserRound size={18} /> Individual
                </span>
                <span>
                  <Layers size={18} /> {catalog.cards.length} cartas
                </span>
              </div>
            </div>
          </>
        )}
        {page > 0 && page < 4 && (
          <div className="je-flow">
            <p className="je-label">
              0{page} / 03 · {pages[page]}
            </p>
            {page === 1 && (
              <div className="je-hero">
                <div>
                  <h1>Central de missões</h1>
                  <p className="je-label">{mission.id} · 6 territórios</p>
                  <h2>{mission.title}</h2>
                  <p>
                    O sistema de matrícula apresenta dificuldades do primeiro contato à confirmação.
                    Ajude Marina ou Rafael a concluir a inscrição com autonomia.
                  </p>
                  <Goal />
                  <Next onClick={() => go(2)}>Configurar missão</Next>
                </div>
                <Board />
              </div>
            )}
            {page === 2 && (
              <>
                <h1>Configure sua jornada</h1>
                <fieldset>
                  <legend>Quem você acompanha?</legend>
                  <div className="je-choices">
                    {catalog.personas.map((p) => (
                      <button
                        key={p.id}
                        aria-pressed={persona.id === p.id}
                        onClick={() => person(p)}
                      >
                        <strong>
                          {p.name}, {p.age}
                        </strong>
                        {p.context}. {p.goal}.
                      </button>
                    ))}
                  </div>
                </fieldset>
                <fieldset>
                  <legend>Seu papel · uma habilidade por partida</legend>
                  <div className="je-choices je-three">
                    {catalog.roles.map((r) => (
                      <button key={r.id} aria-pressed={role.id === r.id} onClick={() => job(r)}>
                        <strong>{r.title}</strong>
                        {abilities[r.ability]}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <fieldset>
                  <legend>Modo de jogo</legend>
                  <div className="je-choices">
                    {(["Desafio", "Aprendizagem"] as const).map((m) => (
                      <button aria-pressed={mode === m} key={m} onClick={() => change(m)}>
                        <strong>
                          {m} · {modes[m]} RP
                        </strong>
                        {m === "Desafio" ? "Configuração oficial" : "Experimental · em validação"}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <Goal />
                <Next onClick={() => go(3)}>Ver briefing</Next>
              </>
            )}
            {page === 3 && (
              <>
                <h1>Briefing da missão</h1>
                <p className="je-label">
                  {mission.id} · {mode} · {modes[mode]} RP
                </p>
                <h2>{mission.title}</h2>
                <section className="je-panel">
                  <h2>
                    {persona.name}, {persona.age} anos
                  </h2>
                  <p>Persona educacional simulada · {persona.context}.</p>
                  <p>
                    Objetivo — {persona.goal}. A matrícula começa com orientações conflitantes e
                    exige atenção até o registro final. Descubra onde surgem as dificuldades e
                    escolha como intervir.
                  </p>
                  <h3>Seu papel · {role.title}</h3>
                  <p>{abilities[role.ability]}</p>
                  <Goal />
                </section>
                <Next onClick={begin}>Entrar na arena</Next>
              </>
            )}
          </div>
        )}
        {playing && (
          <>
            <span className="je-sr" aria-live="polite">
              {phases[game.phase]} · {game.rp} RP · {game.px} PX
            </span>
            {game.phase === "FINISHED" ? (
              <Report g={report(game)} />
            ) : (
              <GameArena
                detail={detail}
                v={view(game)}
                can={(a) => available(game, a)}
                send={send}
                quote={(ids, d) => reservation(game, ids, d)}
              />
            )}
          </>
        )}
        {panel && (
          <Modal name={panel} close={() => open("")}>
            {panel === "Laboratório de Experiência" ? (
              <Lab
                session={session}
                set={(s) => {
                  if (s && playing) s.enter(playing, true);
                  setSession(s);
                }}
                close={() => open("")}
              />
            ) : panel === "Tutorial" ? (
              <Tutorial close={() => open("")} />
            ) : panel === "Manual" ? (
              <Manual />
            ) : panel === "Biblioteca de cartas" ? (
              <Library detail={detail} />
            ) : (
              <>
                <label>
                  <input
                    type="checkbox"
                    checked={motion}
                    onChange={(e) => limit(e.target.checked)}
                  />{" "}
                  Reduzir movimento nesta sessão
                </label>
                <label>
                  Semente da próxima partida (opcional)
                  <input
                    type="number"
                    min="1"
                    max="4294967295"
                    placeholder="Aleatória"
                    value={seed}
                    onChange={(e) => chooseSeed(e.target.value)}
                  />
                </label>
                <p>
                  Use um inteiro de 1 a 4294967295 para reproduzir o cenário.{" "}
                  {game && "Semente atual — " + game.seed}
                </p>
                <p>
                  O progresso é salvo somente neste navegador. Não certifica desempenho acadêmico ou
                  competitivo.
                </p>
                {(game || invalid) && (
                  <button
                    onClick={() => {
                      if (window.confirm("Excluir permanentemente a partida deste navegador?")) {
                        try {
                          clearGame();
                          setFocused(false);
                          setGame(null);
                          mark(false);
                          fail("");
                          notice("");
                          open("");
                          go(0);
                        } catch {
                          fail("Não foi possível excluir.");
                        }
                      }
                    }}
                  >
                    Excluir partida
                  </button>
                )}
              </>
            )}
          </Modal>
        )}
      </div>
    </main>
  );
}
