import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Pentagon, X, ArrowRight, Info, Check } from "lucide-react";
import { axes, catalog, mission, type Card, type PublicState } from "@/lib/jornadaExperiencia";
import { symbols, dimension, abilities, title } from "./presentation";
export function Modal({
  name,
  close,
  children,
}: {
  name: string;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const el = ref.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog className="je-dialog" ref={ref} aria-label={name} onCancel={close}>
      <div className="je-between">
        <h2>{name}</h2>
        <button onClick={close} aria-label={"Fechar " + name}>
          <X />
        </button>
      </div>
      {children}
    </dialog>
  );
}
export function CardFace({
  card: c,
  selected = -1,
  choose,
  details,
  blocked,
  over,
  disabled,
}: {
  card: Card;
  selected?: number;
  choose: () => void;
  details?: () => void;
  disabled?: boolean;
  over?: boolean;
  blocked?: string | null;
}) {
  const Icon = symbols[c.dimension],
    dim = dimension(c.dimension);
  return (
    <div
      data-state={
        blocked
          ? "blocked"
          : over
            ? "over"
            : selected === 0
              ? "main"
              : selected > 0
                ? "support"
                : "ready"
      }
      className={"je-card " + (selected >= 0 ? "je-selected" : "")}
      style={{
        borderTopColor: dim.color,
        backgroundImage:
          "radial-gradient(ellipse at 50% 22%, " + dim.color + "50, transparent 48%)",
      }}
    >
      <button
        type="button"
        disabled={disabled}
        aria-pressed={details ? selected >= 0 : undefined}
        onClick={choose}
      >
        <span className="je-between">
          <b>{c.id}</b>
          <b className="je-price">{c.cost} RP</b>
        </span>
        <span className="je-symbol" style={{ background: dim.color }}>
          <Icon size={29} />
        </span>
        <small>{dim.name}</small>
        <strong>{c.title}</strong>
        <span className="je-caption">
          {selected >= 0 && <Check size={15} />}
          {selected === 0
            ? "Principal"
            : selected > 0
              ? "Apoio " + selected
              : details
                ? "Selecionar"
                : "Ver carta"}
          {blocked ? " · Bloqueada" : over ? " · Acima do saldo" : ""}
        </span>
      </button>
      {details && (
        <button aria-label={"Detalhes " + c.id} onClick={details}>
          <Info size={16} /> Detalhes
        </button>
      )}
    </div>
  );
}
export function Detail({ card: c, game }: { card: Card; game?: PublicState }) {
  return (
    <>
      <p className="je-label">
        {c.id} · {dimension(c.dimension).name} · {c.cost} RP
      </p>
      <h3>Princípio · {c.title}</h3>
      <h3>Intervenção</h3>
      <p>{c.intervention}</p>
      <h3>Aplicação</h3>
      <p>
        Contexto {c.context}. {c.intentions.map((id) => title(catalog.intentions, id)).join(" ou ")}
        .
      </p>
      {game && (
        <p>
          {game.situation.stage} ·{" "}
          {game.hand.find((h) => h.id === c.id)?.restriction ??
            (game.event ? "Sem bloqueio do evento." : "A reviravolta ainda não foi revelada.")}
        </p>
      )}
      <h3>Benefícios potenciais</h3>
      <p>
        {axes
          .filter((k) => c.effects[k])
          .map((k) => dimension(k).name)
          .join(" · ")}
        . Dependem da pertinência e das condições da rodada.
      </p>
      <h3>Risco</h3>
      <p>{c.risk}.</p>
      <h3>O que validar</h3>
      <p>{c.validationIndicator}.</p>
      <details>
        <summary>Ver verso</summary>
        <div className="je-back">
          <Pentagon size={68} />
          Jornada da Experiência
        </div>
      </details>
    </>
  );
}
export function Library({ detail }: { detail?: (id: string) => void }) {
  const [q, query] = useState(""),
    [filter, set] = useState(""),
    [card, show] = useState<Card>();
  const clean = (s: string) =>
    s
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  const list = catalog.cards.filter(
    (c) => (!filter || filter === c.dimension) && clean(c.id + " " + c.title).includes(clean(q)),
  );
  return (
    <>
      <div className="je-row">
        <label>
          Pesquisar
          <input value={q} placeholder="Título ou código" onChange={(e) => query(e.target.value)} />
        </label>
        <label>
          Dimensão
          <select value={filter} onChange={(e) => set(e.target.value)}>
            <option value="">Todas</option>
            {catalog.dimensions.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p role="status">
        {list.length} de {catalog.cards.length} cartas
      </p>
      <div className="je-collection">
        {list.map((c) => (
          <CardFace
            key={c.id}
            card={c}
            choose={() => {
              detail?.(c.id);
              show(c);
            }}
          />
        ))}
      </div>
      {card && (
        <Modal name="Carta da experiência" close={() => show(undefined)}>
          <Detail card={card} />
        </Modal>
      )}
    </>
  );
}
export function Goal() {
  return (
    <p>
      Visite os {mission.situations.length} territórios, alcance IQE de pelo menos{" "}
      {mission.targetIQE} e resolva todas as barreiras críticas. Uma média alta não compensa uma
      barreira aberta.
    </p>
  );
}
export function Manual() {
  return (
    <>
      <Goal />
      <h3>O percurso</h3>
      <p>
        {catalog.situations.map((s) => s.stage).join(" → ")}. Em cada território, você joga seis
        momentos.
      </p>
      <ol>
        {[
          "Leia o incidente e lance o dado. As faces de 1 a 5 sugerem, na ordem, " +
            catalog.dimensions.map((d) => d.name).join(", ") +
            ". A face 6 deixa você escolher. O dado não muda o saldo nem obriga uma jogada.",
          "Investigue até duas evidências. Cada nova consulta custa 1 RP, salvo revelações gratuitas. Releituras são gratuitas.",
          "Escolha sua intenção e até três cartas. A primeira é a principal. As demais apoiam a intervenção. A reserva não debita recursos de projeto (RP).",
          "Confira a reviravolta. Você pode trocar uma carta, mudar a intenção ou manter a estratégia. Cartas bloqueadas são gratuitas e não atuam. Inadequadas ou redundantes custam RP sem benefício.",
          "Confira as consequências e os riscos. Ao passar, você conserva apenas os pontos da investigação e os recursos ainda não gastos.",
          "Leia a avaliação e avance. Depois dos seis territórios, você pode fazer até duas revisitas de 1 RP, inclusive ao mesmo local. A nota mais recente substitui a anterior. Efeitos repetidos não se acumulam.",
        ].map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ol>
      <h3>Como ler os resultados</h3>
      <p>
        O índice de qualidade da experiência (IQE) é a média dos cinco indicadores de 0 a 100. Os
        pontos de experiência (PX) avaliam decisões, até 600 na missão.
      </p>
      <p>
        Por visita, até 20 PX por evidências, 20 pela intenção coerente, 25 pela pertinência das
        intervenções, 20 pela integração (10 por complementaridade, 5 por cobertura e 5 por
        mitigação) e 15 pela resposta ao evento. Uma barreira exige intenção coerente e uma
        intervenção que resolva o problema.
      </p>
      <h3>Papéis · uma utilização por partida</h3>
      {catalog.roles.map((r) => (
        <p key={r.id}>
          <b>{r.title}</b> — {abilities[r.ability]}
        </p>
      ))}
      <h3>Conquistas</h3>
      <p>
        Investigue seis evidências distintas, resolva todas as barreiras, visite seis territórios,
        alcance 90 PX numa rodada, vença a missão ou resolva uma barreira na revisita para
        desbloquear as respectivas conquistas.
      </p>
      <p>
        Desafio e Aprendizagem têm orçamentos diferentes. Os resultados não são comparáveis em
        competição.
      </p>
    </>
  );
}
export function Next({
  children,
  onClick,
  disabled = false,
}: {
  children: ReactNode;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button disabled={disabled} className="je-primary" onClick={onClick}>
      {children}
      <ArrowRight size={19} />
    </button>
  );
}
export function Tutorial({ close }: { close: () => void }) {
  const [step, set] = useState(0);
  const pages = [
    [
      "Acompanhe a pessoa",
      "Percorra os seis territórios da matrícula. Alcance IQE 75 e resolva todas as barreiras críticas. Confira o objetivo da persona antes de agir.",
    ],
    [
      "Leia o placar",
      "RP são recursos de projeto para investigar, intervir e revisitar. PX medem a qualidade estratégica. IQE resume a experiência simulada nos cinco eixos de 0 a 100.",
    ],
    [
      "Procure pistas",
      "Lance o dado. A face sugere uma dimensão ou escolha livre. Investigue evidências pelo custo indicado para compreender a dificuldade. A pista não obriga uma escolha.",
    ],
    [
      "Monte o plano",
      "Defina a intenção. Selecione uma carta principal e até dois apoios. Toque ou pressione Espaço de novo para remover. A reserva de RP só vira gasto na confirmação, após a reviravolta.",
    ],
    [
      "Confira o impacto",
      "Compare a variação no radar com o objetivo da pessoa. Uma barreira crítica aberta impede a vitória mesmo com IQE alto. Após o percurso, cada revisita disponível custa 1 RP e substitui a pontuação do território.",
    ],
  ];
  return (
    <>
      <div aria-live="polite" aria-atomic="true">
        <p className="je-label">
          Passo {step + 1} de {pages.length}
        </p>
        <h3>{pages[step]![0]}</h3>
        <p>{pages[step]![1]}</p>
      </div>
      <div className="je-row">
        <button
          className="je-primary"
          onClick={() => (step === pages.length - 1 ? close() : set(step + 1))}
        >
          {step === pages.length - 1 ? "Concluir" : "Próximo"}
        </button>
        {step > 0 && <button onClick={() => set(step - 1)}>Anterior</button>}
        <button onClick={close}>Ignorar</button>
      </div>
    </>
  );
}
