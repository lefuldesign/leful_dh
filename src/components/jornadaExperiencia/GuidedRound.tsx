import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { catalog, lookup, mission } from "@/lib/jornadaExperiencia/catalog";
import { evaluate } from "@/lib/jornadaExperiencia/scoring";

const scene = lookup(catalog.situations, "MIS-01-S01");
const clue = lookup(catalog.evidence, "MIS-01-S01-E1");

const options = [
  {
    id: "ACE-06",
    intention: "INT-03",
    label: "Reescrever as instruções em linguagem direta",
    outcome: "Marina entende as instruções mais rápido, mas os dois prazos ainda se contradizem.",
    check:
      "Depois de alinhar as fontes, observe se ela consegue dizer até quando pode se inscrever.",
  },
  {
    id: "EMO-03",
    intention: "INT-03",
    label: "Mostrar as etapas e o prazo na tela de matrícula",
    outcome:
      "Marina consegue planejar as próximas etapas, mas ainda não sabe em qual data confiar se o edital disser outra coisa.",
    check: "Confira se ela identifica o mesmo prazo na tela e no edital, sem pedir ajuda.",
  },
  {
    id: "VAL-10",
    intention: "INT-07",
    label: "Confirmar o prazo oficial e alinhar as duas fontes",
    outcome:
      "Marina encontra uma única data na página e no edital. Agora ela consegue decidir quando iniciar a matrícula.",
    check:
      "Peça que ela localize e explique o prazo no celular. A data unificada não garante, por si só, que as instruções sejam fáceis de entender.",
  },
] as const;

export function GuidedRound({
  onExit,
  onContinue,
}: {
  onExit: () => void;
  onContinue: () => void;
}) {
  const [choice, choose] = useState<(typeof options)[number] | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const target = heading.current;
    target?.focus({ preventScroll: true });
    target?.scrollIntoView?.({ block: "nearest" });
  }, [choice]);

  const result = choice
    ? evaluate(
        scene,
        { cards: [choice.id], intention: choice.intention },
        [clue.id],
        [],
        mission.initialDimensions,
        [],
      )
    : null;

  return (
    <section className="je-flow je-guided" aria-labelledby="je-guided-title">
      <button type="button" onClick={onExit}>
        <ArrowLeft size={17} aria-hidden="true" /> Voltar ao portal do jogo
      </button>
      <p className="je-label">Rodada guiada · Descoberta</p>
      {!choice ? (
        <>
          <h1 id="je-guided-title" tabIndex={-1} ref={heading}>
            Qual prazo Marina deve seguir?
          </h1>
          <p>
            Marina consulta a matrícula pelo celular no intervalo do trabalho. Ela quer saber se
            ainda pode se inscrever.
          </p>
          <p className="je-panel">
            <strong>Pista:</strong> {clue.text}
          </p>
          <h2 id="je-guided-choices">O que você mudaria primeiro?</h2>
          <div className="je-choices" role="group" aria-labelledby="je-guided-choices">
            {options.map((option) => (
              <button type="button" key={option.id} onClick={() => choose(option)}>
                <strong>{lookup(catalog.cards, option.id).title}</strong>
                {option.label}
              </button>
            ))}
          </div>
          <p>
            <small>Sem cronômetro. Esta rodada não altera a sua partida salva.</small>
          </p>
        </>
      ) : (
        <>
          <h1 id="je-guided-title" tabIndex={-1} ref={heading}>
            O que mudou para Marina?
          </h1>
          <div className="je-panel">
            <p>
              <strong>Sua decisão:</strong> {choice.label}.
            </p>
            <p>{choice.outcome}</p>
            <p>
              <strong>O que validar com pessoas:</strong> {choice.check}
            </p>
          </div>
          <p>
            <small>Consequência simulada. Não é um resultado de pesquisa com usuários.</small>
          </p>
          {result && (
            <details className="je-panel">
              <summary>Ver detalhes da avaliação</summary>
              <p>
                <strong>{result.px} pontos de experiência</strong> nesta rodada simulada;{" "}
                {result.cost} recurso de projeto na intervenção.
              </p>
              <ul>
                {catalog.dimensions.map(({ id, name }) => (
                  <li key={id}>
                    {name}: {result.delta[id] > 0 ? "+" : ""}
                    {result.delta[id]} no indicador simulado
                  </li>
                ))}
              </ul>
              <p>A pontuação do jogo não confirma que Marina concluiu a matrícula.</p>
            </details>
          )}
          <div className="je-row">
            <button type="button" onClick={() => choose(null)}>
              Experimentar outra decisão
            </button>
            <button type="button" className="je-primary" onClick={onContinue}>
              Ir para a jornada completa <ArrowRight size={19} aria-hidden="true" />
            </button>
          </div>
        </>
      )}
    </section>
  );
}
