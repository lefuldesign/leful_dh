import { Radar } from "./art";
import { questions } from "./presentation";
import { axes, catalog, iqe, type PublicState, type GameReport } from "@/lib/jornadaExperiencia";
import { dimension, title } from "./presentation";
import { Download, Printer } from "lucide-react";
type Visit = PublicState["history"][number];
export function Effects({ h }: { h: Visit }) {
  return (
    <div className="je-row">
      {axes.map((k) => (
        <span key={k} className={h.delta[k] > 0 ? "je-gain" : h.delta[k] < 0 ? "je-loss" : ""}>
          {dimension(k).name}{" "}
          <strong>
            {h.delta[k] > 0 ? "+" : ""}
            {h.delta[k]}
          </strong>{" "}
          → {h.after[k]}
        </span>
      ))}
    </div>
  );
}
export function Outcome({ h, persona }: { h: Visit; persona: string }) {
  return (
    <>
      <p>
        {h.passed
          ? "Você passou sem aplicar intervenções."
          : h.adapted
            ? "Você adaptou a estratégia."
            : "Você manteve a estratégia."}{" "}
        Gasto total de {h.spent} RP, incluindo {h.cost} RP em cartas.
      </p>
      {h.charges.map((c) => (
        <p key={c.id} className={c.status === "bloqueada" ? "je-loss" : "je-applied"}>
          {c.status !== "bloqueada" && "Aplicada · "}
          <b>
            {c.id} · {title(catalog.cards, c.id)} · {c.status} · {c.paid} RP
          </b>{" "}
          — {c.reason}.
        </p>
      ))}
      {h.discard.map((id) => (
        <p className="je-discard" key={id}>
          Descartada · {id} · {title(catalog.cards, id)}
        </p>
      ))}
      <Effects h={h} />
      {axes.some((k) => h.delta[k] < 0) && (
        <p>Revise as perdas nas dimensões com sinal negativo antes de avançar.</p>
      )}
      <p>
        Barreiras resolvidas nesta visita — {h.resolved.join(", ") || "nenhuma"}. Pendentes —{" "}
        {h.consequence.pending.join(", ") || "nenhuma"}.
      </p>
      {h.consequence.difficulties.map((d) => (
        <p key={d}>Atenção — {d}</p>
      ))}
      <p>
        <b>Hipótese narrativa de {persona} · simulação</b> — “
        {questions[persona]?.[h.situation.slice(-3)]}”
      </p>
      <p>
        Validar com pessoas reais —{" "}
        {h.validateWithUsers.join(" · ") || "observar as dificuldades nesta etapa"}.
      </p>
      {h.consequence.hypotheses.map((t) => (
        <p key={t}>{t}</p>
      ))}
    </>
  );
}
export function Score({ h }: { h: Visit }) {
  return (
    <>
      <h3>
        {h.px} PX nesta visita · IQE {h.iqe.toFixed(1).replace(".", ",")}
      </h3>
      <p>
        Contexto {h.score.C}/20 · Intenção {h.score.I}/20 · Pertinência {h.score.P}/25 · Integração{" "}
        {h.score.S}/20 · Resposta {h.score.R}/15
      </p>
      <p>
        {h.evidence.length} evidência(s) ·{" "}
        {h.score.I ? "Intenção compatível" : "Sem intenção validada"} ·{" "}
        {h.primary ? "Principal pertinente" : "Sem principal pertinente"} · {h.supports.length}{" "}
        apoio(s) efetivo(s) · {h.score.R ? "Resposta sem bloqueio" : "Sem bônus de resposta"}
      </p>
      <p>
        Integração — complementaridade {h.detail.complement}, cobertura {h.detail.coverage},
        mitigação {h.detail.mitigation}.
      </p>
    </>
  );
}
export function Report({ g }: { g: GameReport }) {
  function download() {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([JSON.stringify(g, null, 2)], { type: "application/json" }),
    );
    a.download = "Jornada-" + g.seed + ".json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  return (
    <article className="je-report">
      <p className="je-label">
        {g.mission.id} · Relatório final · Semente {g.seed}
      </p>
      <h1>{g.success ? "Missão cumprida" : "Missão com pendências"}</h1>
      <h2>{g.mission.title}</h2>
      <p>
        {g.persona.name} · {title(catalog.roles, g.role)} · {g.mode}
        {g.mode === "Aprendizagem" ? " (em validação)" : ""}
      </p>
      <p>{g.notice} Os modos têm orçamentos diferentes e não são comparáveis em competições.</p>
      <div className="je-row je-no-print">
        <button onClick={download}>
          <Download /> Exportar JSON
        </button>
        <button onClick={() => window.print()}>
          <Printer /> Imprimir ou salvar PDF
        </button>
      </div>
      <section className="je-panel">
        <h2>
          {g.px} PX estratégicos · IQE {iqe(g.initial)} → {g.iqe.toFixed(1).replace(".", ",")}
        </h2>
        <p>
          PX avaliam a estratégia. IQE descreve a experiência simulada. O resultado não comprova
          acessibilidade ou qualidade de uso.
        </p>
        <div className="je-comparison">
          {["Inicial", "Final", "Sobreposição"].map((name, i) => (
            <figure key={name}>
              <figcaption>{name}</figcaption>
              <Radar values={i ? g.final : g.initial} initial={i === 2 ? g.initial : undefined} />
            </figure>
          ))}
        </div>
        <p>
          Escala de 0 a 100 · intervalos de 20. Na sobreposição, tracejado inicial e linha contínua
          final.
        </p>
        <table>
          <thead>
            <tr>
              <th>Dimensão</th>
              <th>Início</th>
              <th>Fim</th>
              <th>Variação</th>
            </tr>
          </thead>
          <tbody>
            {axes.map((k) => (
              <tr key={k}>
                <th scope="row">{dimension(k).name}</th>
                <td>{g.initial[k]}</td>
                <td>{g.final[k]}</td>
                <td>
                  {g.final[k] > g.initial[k] ? "+" : ""}
                  {g.final[k] - g.initial[k]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          {g.spent} RP consumidos · {g.remaining} RP restantes ·{" "}
          {g.visits.filter((h) => h.revisit).length} revisita(s)
        </p>
        <p>
          Barreiras resolvidas — {g.resolved.join(", ") || "nenhuma"}. Pendentes —{" "}
          {g.pending.join(", ") || "nenhuma"}. Meta de IQE — {g.mission.targetIQE}.
        </p>
        <p>
          Conquistas —{" "}
          {g.achievements.map((id) => title(catalog.achievements, id)).join(" · ") || "nenhuma"}
        </p>
      </section>
      <h2>Histórico de decisões</h2>
      {g.visits.map((h, i) => (
        <section className="je-panel" key={i}>
          <h2>
            {i + 1}. {h.territory}
            {h.revisit ? " · Revisita" : ""}
          </h2>
          <p>
            Dado {h.die} · {title(catalog.intentions, h.intention) || "Sem intenção"} ·{" "}
            {h.environment?.title ?? "Sem evento"}
          </p>
          {h.original && (
            <p>
              Plano inicial — {title(catalog.intentions, h.original.intention)} ·{" "}
              {h.original.cards.join(", ")}
            </p>
          )}
          <p>Evidências — {h.detail.observations.map((o) => o.text).join(" ") || "nenhuma"}</p>
          <Outcome h={h} persona={g.persona.name} />
          <Score h={h} />
        </section>
      ))}
      <h2>Recomendações de validação</h2>
      <ul>
        {g.recommendations.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
    </article>
  );
}
