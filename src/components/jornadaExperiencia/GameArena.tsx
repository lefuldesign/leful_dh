import { questions, incidents } from "./presentation";
import { abilities, title, phases, dimension, symbols } from "./presentation";
import { useState } from "react";
import {
  Dice1,
  Dice2,
  Dice3,
  Dice4,
  Dice5,
  Dice6,
  Search,
  Shuffle,
  Undo2,
  Trophy,
  Layers,
  ShieldAlert,
  UserRound,
} from "lucide-react";
import {
  catalog,
  mission,
  type Action,
  type PublicState,
  type Card,
} from "@/lib/jornadaExperiencia";
import { Board, Radar } from "./art";
import { CardFace, Modal, Detail, Next } from "./Resources";
import { Score, Effects, Outcome } from "./Report";
type Props = {
  detail?: (id: string) => void;
  v: PublicState;
  send: (a: Action) => void;
  can: (a: Action) => { allowed: boolean; reason: string | null };
  quote: (ids: string[], discount?: string) => number;
};
function EventInfo({ v }: { v: PublicState }) {
  const e = v.event;
  if (!e) return null;
  return (
    <div className="je-event">
      <h3>
        <Shuffle /> {e.title}
      </h3>
      <p>
        {e.id === "EVT-01"
          ? "O prazo foi antecipado. Confira as restrições da mão antes de confirmar."
          : e.id === "EVT-08"
            ? "As informações entram em conflito. Confira se a estratégia ajuda a esclarecer as condições de matrícula."
            : e.id === "EVT-25"
              ? "Uma nova pista pode mudar sua decisão. Consulte as evidências disponíveis no painel da persona."
              : e.id === "EVT-30"
                ? "O contexto permanece estável. Não há restrições adicionais."
                : e.description}
      </p>
      {e.id === "EVT-25" &&
        v.clues.filter((c) => c.consulted).map((c) => <p key={c.id}>{c.text}</p>)}
      {e.id === "EVT-03" && (
        <p>
          Continuidade local — {e.local ? "disponível" : "indisponível"}. Tratamento de falhas —{" "}
          {e.operational ? "viável" : "inviável"}.
        </p>
      )}
      {v.hand
        .filter((c) => c.restriction)
        .map((c) => (
          <p key={c.id}>
            {c.id} · {c.restriction} · sem efeito ou cobrança
          </p>
        ))}
      <p>Mantenha a decisão ou ajuste a intenção e as cartas.</p>
    </div>
  );
}
function Strategy({ detail, v, send, can, quote }: Props) {
  const [card, show] = useState<Card>(),
    [discount, setDiscount] = useState("");
  const ids = v.selected;
  const twist = v.phase === "TWIST";
  const eligible = ids.filter((id) => can({ type: "confirm", discount: id }).allowed);
  const chosen = eligible.includes(discount) ? discount : "";
  const confirm: Action = chosen ? { type: "confirm", discount: chosen } : { type: "confirm" };
  const decision: Action = twist ? confirm : { type: "twist" };
  const check = can(decision);
  const { intention, selected } = v;
  function update(cards: string[], intent: string) {
    setDiscount("");
    send({ type: cards.length && intent ? "plan" : "draft", plan: { cards, intention: intent } });
  }
  const role = catalog.roles.find((r) => r.id === v.role)!;
  const swapSkill = role.ability === "swapBefore" || role.ability === "swapAfter";
  const swap = (id: string): Action =>
    twist && !v.swapped ? { type: "swap", id } : { type: "ability", id };
  return (
    <>
      {twist && <EventInfo v={v} />}
      <div className="je-between">
        <label>
          Intenção
          <select value={intention} onChange={(e) => update(selected, e.target.value)}>
            <option disabled value="">
              Escolha o que deseja mudar
            </option>
            {catalog.intentions.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </select>
        </label>
        <strong aria-live="polite">
          <span key={quote(selected, chosen)} className="je-pop">
            Reserva · {quote(selected, chosen)} RP / {v.rp} RP disponíveis
          </span>
        </strong>
      </div>
      <div className="je-row je-slots">
        {["Principal", "Apoio 1", "Apoio 2"].map((label, i) =>
          selected[i] ? (
            <button
              key={label}
              onClick={() =>
                update(
                  selected.filter((c) => c !== selected[i]),
                  intention,
                )
              }
            >
              {label} · {selected[i]} ×
            </button>
          ) : (
            <span key={label}>{label} · livre</span>
          ),
        )}
      </div>
      <p>
        Escolha primeiro a carta principal e depois os apoios. Selecione de novo para remover. A
        reserva só será debitada na confirmação.
      </p>
      <div className="je-sr" role="status" aria-atomic="true">
        {selected.length
          ? selected
              .map((id, i) => (i ? "Apoio " + i : "Principal") + " · " + title(catalog.cards, id))
              .join(". ")
          : "Nenhuma carta selecionada."}
      </div>
      <div className="je-hand">
        {v.hand.map((c) => {
          const chosenIndex = selected.indexOf(c.id);
          const next =
            chosenIndex >= 0 ? selected.filter((id) => id !== c.id) : [...selected, c.id];
          const swapAction = swap(c.id);
          return (
            <div key={c.id}>
              <CardFace
                card={c}
                selected={chosenIndex}
                blocked={c.restriction}
                over={quote(chosenIndex >= 0 ? selected : next, chosen) > v.rp}
                choose={() => update(next, intention)}
                details={() => {
                  detail?.(c.id);
                  show(c);
                }}
                disabled={
                  chosenIndex < 0 &&
                  !can({
                    type: "draft",
                    plan: { cards: next, intention },
                  }).allowed
                }
              />
              {(swapAction.type === "swap" || swapSkill) && can(swapAction).allowed && (
                <button
                  aria-label={"Trocar " + c.id}
                  onClick={() => {
                    setDiscount("");
                    send(swapAction);
                  }}
                >
                  <Shuffle size={16} /> {swapAction.type === "ability" ? "Usar troca" : "Trocar"}
                </button>
              )}
            </div>
          );
        })}
      </div>
      {selected.length > 0 && (
        <section className="je-plan" aria-label="Plano selecionado">
          {selected.map((id, i) => {
            const c = v.hand.find((item) => item.id === id)!;
            return (
              <button
                key={id}
                onClick={() => {
                  detail?.(c.id);
                  show(c);
                }}
              >
                <span className="je-sr">Consultar </span>
                <small>
                  {id} · {i ? "Apoio " + i : "Principal"} · {c.cost} RP
                </small>
                {c.title}
              </button>
            );
          })}
          <strong>Reserva total · {quote(selected, chosen)} RP</strong>
        </section>
      )}
      {card && (
        <Modal name="Carta da experiência" close={() => show(undefined)}>
          <Detail card={card} game={v} />
        </Modal>
      )}
      {twist && role.ability === "discountOne" && !v.used && (
        <label>
          Habilidade do estrategista
          <select value={chosen} onChange={(e) => setDiscount(e.target.value)}>
            <option value="">Guardar desconto</option>
            {eligible.map((id) => (
              <option key={id} value={id}>
                Descontar 1 RP de {id}
              </option>
            ))}
          </select>
        </label>
      )}
      <p role="status">
        {!intention
          ? "Escolha uma intenção."
          : !selected.length
            ? "Selecione uma carta principal."
            : check.reason}
      </p>
      <div className="je-row">
        <Next disabled={!selected.length || !check.allowed} onClick={() => send(decision)}>
          {twist ? "Confirmar intervenções" : "Revelar reviravolta"}
        </Next>
        <button onClick={() => send({ type: "pass" })}>Passar sem intervir</button>
      </div>
    </>
  );
}
export function GameArena(props: Props) {
  const [expand, zoom] = useState(false);
  const { v, send, can } = props,
    s = v.situation,
    h = v.history.at(-1);
  const role = catalog.roles.find((r) => r.id === v.role)!;
  const ability: Action = { type: "ability" };
  const Dice = [Dice1, Dice2, Dice3, Dice4, Dice5, Dice6][v.die - 1] ?? Dice6;
  const observations = [
    ...new Set([
      ...v.history.flatMap((x) => x.detail.observations.map((o) => o.text)),
      ...v.clues.flatMap((c) => (c.text ? [c.text] : [])),
    ]),
  ];
  return (
    <>
      <div className="je-between je-hud">
        <div>
          <span className="je-label">
            {mission.id} · {v.mode} ·{" "}
            {(v.history.length >= v.territories.length &&
              !["CONSEQUENCE", "CONQUEST"].includes(v.phase)) ||
            h?.revisit
              ? "Revisita"
              : "Território " +
                (v.territories.findIndex((t) => t.current) + 1) +
                " de " +
                v.territories.length}
            {v.mode === "Aprendizagem" ? " em validação" : ""}
          </span>
          <h1>
            {s.stage} <span> / {s.title}</span>
          </h1>
        </div>
        <div className="je-row">
          <strong key={v.rp} className="je-pop">
            <Layers /> {v.rp} RP
          </strong>
          <strong>{v.px} PX</strong>
        </div>
      </div>
      <button className="je-jump" onClick={() => document.getElementById("je-turn")?.focus()}>
        Ir para {phases[v.phase]}
      </button>
      <div className="je-arena">
        <aside className="je-panel je-person">
          <p className="je-label">Pessoa e contexto</p>
          <h2>
            <UserRound /> {v.persona.name}, {v.persona.age}
          </h2>
          <p>{v.persona.context}</p>
          <p className="je-voice">
            <b>Simulação educacional</b>
            <br />“{questions[v.persona.name]?.[s.id.slice(-3)]}”
          </p>
          {h && (
            <details>
              <summary>Última consequência</summary>
              <Effects h={h} />
              {h.consequence.difficulties.map((d) => (
                <p key={d}>{d}</p>
              ))}
            </details>
          )}
          <p>
            <b>Objetivo</b> · {v.persona.goal}
          </p>
          <details>
            <summary>Evidências ({observations.length})</summary>
            {observations.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </details>
          <hr />
          <h3>{role.title}</h3>
          <p>{abilities[role.ability]}</p>
          {v.used ? (
            <b>Habilidade utilizada</b>
          ) : ["swapBefore", "swapAfter", "discountOne"].includes(role.ability) ? (
            <small>Uso único na mão de cartas</small>
          ) : (
            <>
              <button disabled={!can(ability).allowed} onClick={() => send(ability)}>
                Usar habilidade
              </button>
              {!can(ability).allowed && <small>{can(ability).reason}</small>}
            </>
          )}
          {v.barrierShown && <p>Barreira · {v.barrierShown}</p>}
          {v.phase !== "TWIST" && v.event && ["INVESTIGATION", "STRATEGY"].includes(v.phase) && (
            <EventInfo v={v} />
          )}
        </aside>
        <div className="je-center">
          <Board game={v} />
          <button className="je-enlarge" onClick={() => zoom(true)}>
            Ampliar radar
          </button>
          {expand && (
            <Modal name="Radar da experiência" close={() => zoom(false)}>
              <Radar values={v.indicators} />
              <p>
                {v.persona.name} · {s.stage} · Escala de 0 a 100, com intervalos de 20.
              </p>
              {catalog.dimensions.map((d) => (
                <p key={d.id}>
                  {d.id} · {d.name} · {v.indicators[d.id]} · variação {h?.delta[d.id] ?? 0}
                </p>
              ))}
            </Modal>
          )}
          <div className="je-key" aria-hidden="true">
            {v.territories.map((t, i) => (
              <span key={t.id}>
                {i + 1} {t.name} {t.current ? "Atual" : ""}
                {t.visits ? " ✓" : ""}
                {t.critical ? " !" : ""}
                {t.revisit ? " ↺" : ""}
              </span>
            ))}
          </div>
          <div className="je-legend">○ A visitar · ✓ Concluído · ! Crítica · ↺ Revisita</div>
          <details>
            <summary>Tabuleiro em texto · {s.stage}</summary>
            <ol>
              {v.territories.map((t) => (
                <li key={t.id}>
                  {t.name} · {t.current ? "Atual" : t.visits ? "Concluído" : "A visitar"} ·{" "}
                  {t.visits} visita(s) {t.critical && "· Barreira crítica"}{" "}
                  {t.revisit && "· Revisita disponível"}
                </li>
              ))}
            </ol>
          </details>
        </div>
        <aside aria-label="Radar em texto" className="je-panel je-meters">
          <div className="je-label">Radar · 0 a 100 · passo 20</div>
          <div className="je-between">
            <h2>IQE {v.iqe.toFixed(1).replace(".", ",")}</h2>
            <small>Meta {mission.targetIQE}</small>
          </div>
          {catalog.dimensions.map((d) => {
            const Icon = symbols[d.id];
            return (
              <div key={d.id}>
                <div className="je-between">
                  <span>
                    <Icon size={17} /> {d.name}
                  </span>
                  <b>
                    {v.indicators[d.id]}{" "}
                    <span className={h && h.delta[d.id] < 0 ? "je-loss" : "je-change"}>
                      {h && <span className="je-sr"> Variação </span>}
                      {h && (h.delta[d.id] > 0 ? "+" : "") + h.delta[d.id]}
                    </span>
                  </b>
                </div>
                <div className="je-track">
                  <div style={{ width: v.indicators[d.id] + "%", background: d.color }} />
                </div>
              </div>
            );
          })}
          <details>
            <summary>
              <ShieldAlert size={17} /> Barreiras abertas ({v.open.length})
            </summary>
            {v.territories
              .filter((t) => t.critical)
              .map((t) => (
                <p key={t.id}>{t.name}</p>
              ))}
          </details>
          <details>
            <summary>
              <Trophy size={17} /> Conquistas ({v.achievements.length})
            </summary>
            {v.achievements.map((id) => (
              <p key={id}>{title(catalog.achievements, id)}</p>
            ))}
          </details>
        </aside>
      </div>
      <section className="je-play">
        <div className="je-strip">
          {v.persona.name} · {s.stage} · {v.rp} RP · {v.px} PX · IQE {v.iqe.toLocaleString("pt-BR")}
          {v.selected.length > 0 && ["STRATEGY", "TWIST"].includes(v.phase) && (
            <span className="je-picks"> {v.selected.join(" + ")}</span>
          )}
        </div>
        <ol className="je-phases">
          {Object.entries(phases)
            .slice(0, -1)
            .map(([k, t], i) => (
              <li key={k} aria-current={v.phase === k ? "step" : undefined}>
                {i + 1} · {t}
              </li>
            ))}
        </ol>
        <h2 id="je-turn" tabIndex={-1}>
          {phases[v.phase]} · {s.title}
        </h2>
        {v.phase === "SITUATION" && (
          <>
            <p>
              <b>
                {v.persona.name} · {v.persona.goal}
              </b>
            </p>
            <p>{incidents[s.id.slice(-3)]}</p>
            <button className="je-primary" onClick={() => send({ type: "roll" })}>
              <Dice6 /> Lançar dado
            </button>
          </>
        )}
        {v.phase === "INVESTIGATION" && (
          <>
            <p>
              <Dice className="je-die" size={42} /> Face {v.die} ·{" "}
              {v.guide === "livre"
                ? "Escolha livre"
                : dimension(catalog.dimensions[v.die - 1]!.id).name}
              . Use como pista, sem obrigação.
            </p>
            <p>Investigue para entender a dificuldade antes de comprometer seus RP.</p>
            {v.clues.map((c, i) => {
              const a: Action = { type: "investigate", id: c.id };
              return (
                <div aria-live="polite" className="je-row je-clue" key={c.id}>
                  <button disabled={c.consulted || !can(a).allowed} onClick={() => send(a)}>
                    <Search size={18} /> Evidência {i + 1} ·{" "}
                    {c.consulted ? "consultada" : c.cost + " RP"}
                  </button>
                  <span key={c.text} className="je-pop">
                    {c.text || can(a).reason}
                  </span>
                </div>
              );
            })}
            <Next onClick={() => send({ type: "strategy" })}>Definir estratégia</Next>
          </>
        )}
        {(v.phase === "STRATEGY" || v.phase === "TWIST") && <Strategy key={v.phase} {...props} />}
        {v.phase === "CONSEQUENCE" && h && (
          <>
            <Outcome h={h} persona={v.persona.name} />
            <Next onClick={() => send({ type: "read" })}>Ver conquista</Next>
          </>
        )}
        {v.phase === "CONQUEST" && h && (
          <>
            <Score h={h} />
            <details>
              <summary>Rever impacto nas dimensões</summary>
              <Effects h={h} />
            </details>
            <p className="je-pop je-award">
              <Trophy /> Conquistas acumuladas ·{" "}
              {v.achievements.map((id) => title(catalog.achievements, id)).join(" · ") ||
                "nenhuma ainda"}
            </p>
            {can({ type: "advance" }).allowed && (
              <Next onClick={() => send({ type: "advance" })}>Avançar território</Next>
            )}
            {can({ type: "finish" }).allowed && (
              <>
                <Next onClick={() => send({ type: "finish" })}>Encerrar missão</Next>
                {v.territories.some((t) => t.revisit) && (
                  <>
                    <p>Revisitar custa 1 RP. A pontuação mais recente substituirá a anterior.</p>
                    <div className="je-row">
                      {v.territories
                        .filter((t) => t.revisit)
                        .map((t) => (
                          <button key={t.id} onClick={() => send({ type: "revisit", id: t.id })}>
                            <Undo2 size={17} />
                            {t.name}
                          </button>
                        ))}
                    </div>
                  </>
                )}
              </>
            )}
          </>
        )}
      </section>
    </>
  );
}
