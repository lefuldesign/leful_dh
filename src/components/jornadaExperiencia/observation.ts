import type { Action, State } from "@/lib/jornadaExperiencia";
import { modes } from "@/lib/jornadaExperiencia";

export const questions = {
  Acessibilidade: [
    "Consegui perceber as informações necessárias.",
    "Consegui operar os controles com os recursos que uso.",
    "Consegui acompanhar as mudanças de tela.",
  ],
  Usabilidade: [
    "Identifiquei o próximo passo em cada rodada.",
    "Encontrei as informações que procurei.",
    "Consegui revisar minhas escolhas antes de confirmar.",
  ],
  Funcionalidade: [
    "Os controles executaram as ações indicadas.",
    "O saldo refletiu as operações realizadas.",
    "A retomada recuperou a partida no ponto esperado.",
  ],
  Emoção: [
    "Senti curiosidade pelo que aconteceria a seguir.",
    "Senti tensão ao tomar decisões.",
    "Senti satisfação ao ver as consequências.",
  ],
  Valor: [
    "A missão foi relevante para meus interesses.",
    "Identifiquei uma aplicação para a atividade.",
    "Considero que a atividade valeu o tempo dedicado.",
  ],
};
export const items = Object.entries(questions).flatMap(([group, list]) =>
  list.map((label, i) => ({ group, label, key: group + (i + 1) })),
);
export const options = [
  "1 · Discordo totalmente",
  "2 · Discordo",
  "3 · Nem concordo nem discordo",
  "4 · Concordo",
  "5 · Concordo totalmente",
  "Não se aplica",
  "Prefiro não responder",
];
declare const __JORNADA_REVISION__: string | null;
export const version = {
  jogo: "MVP 0.4",
  versao: "03E",
  esquema: "03D.1",
  commit:
    import.meta.env.PROD && typeof __JORNADA_REVISION__ !== "undefined"
      ? __JORNADA_REVISION__
      : null,
};
type Entry = { ms: number; tipo: string; alvo: string | null };
function csv(rows: unknown[][]) {
  return rows
    .map((row) => row.map((x) => '"' + String(x ?? "NA").replaceAll('"', '""') + '"').join(","))
    .join("\r\n");
}
export class Session {
  readonly id = crypto.randomUUID?.() ?? crypto.getRandomValues(new Uint32Array(4)).join("-");
  readonly data = new Date().toISOString();
  private origin = performance.now();
  private events: Entry[] = [];
  private context: Record<string, string | number> = {};
  private result: Record<string, string | number> = {};
  private pending: string[] = [];
  private gameId = "";
  answers: Record<string, string> = {};
  active = true;
  constructor(
    readonly dispositivo: string,
    readonly modalidade: string,
  ) {
    this.log("sessao");
  }
  private elapsed() {
    return Math.round(performance.now() - this.origin);
  }
  log(tipo: string, alvo: string | null = null) {
    if (this.active) this.events.push({ ms: this.elapsed(), tipo, alvo });
  }
  stop() {
    this.log("fim_sessao");
    this.active = false;
  }
  erase() {
    this.active = false;
    this.events = [];
    this.answers = {};
    this.context = {};
    this.result = {};
    this.gameId = "";
    this.pending = [];
  }
  save(id: string) {
    if (id === this.gameId) this.log("salvar");
  }
  enter(g: State, resume = false) {
    if (!this.active) return;
    if (this.gameId && (!resume || this.gameId !== g.id)) {
      this.stop();
      return;
    }
    if (!this.gameId) {
      this.gameId = g.id;
      this.context = {
        missao: g.mission,
        persona: g.persona,
        papel: g.role,
        semente: g.seed,
        modo: g.budget === modes.Desafio ? "Desafio" : "Aprendizagem",
        inicio: resume ? "parcial" : "integral",
      };
      this.pending = [...g.open];
      this.log(resume ? "retomar" : "partida");
      this.position(g);
      this.snapshot(g);
    } else this.log("retomar");
  }
  private position(g: State) {
    this.log("territorio", g.round.situation);
    this.log("momento", g.phase);
  }
  private snapshot(g: State) {
    this.result = {
      rp_gastos: g.budget - g.rp,
      pendentes: g.open.length,
      resolvidas: this.pending.filter((x) => !g.open.includes(x)).length,
    };
    if (g.phase === "FINISHED") {
      this.result["resultado"] = g.success ? "vitoria" : "derrota";
      this.log("fim_partida");
      this.stop();
    }
  }
  action(a: Action, b: State, g: State) {
    if (!this.active || this.gameId !== b.id) return;
    const r = g.round;
    if (a.type === "roll") this.log("dado", String(r.die));
    if (a.type === "investigate" || a.type === "ability" || a.type === "twist")
      for (const id of r.evidence)
        if (!b.round.evidence.includes(id))
          this.log(a.type === "twist" ? "pista_automatica" : "evidencia", id);
    if (
      a.type === "draft" ||
      a.type === "plan" ||
      ((a.type === "swap" || a.type === "ability") && b.round.cards.length !== r.cards.length)
    ) {
      if (b.round.intention !== r.intention) this.log("intencao", r.intention);
      b.round.cards.filter((id) => !r.cards.includes(id)).forEach((id) => this.log("remover", id));
      r.cards.forEach((id, i) => {
        if (b.round.cards[i] !== id) this.log(i ? "apoio" : "principal", id);
      });
      if (
        b.round.cards.some((id) => !r.cards.includes(id)) ||
        (b.round.intention && b.round.intention !== r.intention)
      )
        this.log("revisao");
    }
    if (a.type === "twist") {
      this.log("estrategia");
      this.log("reviravolta", r.event);
    }
    if (a.type === "confirm" || a.type === "pass") {
      this.log(a.type === "confirm" ? "confirmar" : "passar");
      if (g.history.at(-1)?.adapted) this.log("adaptacao");
      this.log("consequencia");
    }
    if (a.type === "read") this.log("conquista");
    if (a.type === "revisit") this.log("revisita", a.id);
    if (g.phase === "SITUATION" && b.phase !== g.phase) this.position(g);
    else if (b.phase !== g.phase) this.log("momento", g.phase);
    this.snapshot(g);
  }
  export() {
    if (!this.events.length) return null;
    const ms = this.active ? this.elapsed() : this.events.at(-1)!.ms;
    const metrics: Record<string, number | string | null> = {
      sessao_ms: ms,
      partida_ms: null,
      ativo_ms: null,
      interrupcao_ms: null,
      resultado: null,
      ...this.result,
    };
    for (const name of [
      "evidencia",
      "detalhe",
      "revisao",
      "revisita",
      "manual",
      "biblioteca",
      "imersao_on",
      "imersao_off",
    ])
      metrics[name] = this.events.filter((e) => e.tipo === name).length;
    metrics["alternancias"] = Number(metrics["imersao_on"]) + Number(metrics["imersao_off"]);
    let start: number | undefined,
      hidden = false,
      portal = false,
      area = "",
      phase = "";
    let active = 0;
    this.events.forEach(({ tipo, alvo, ms: t }, i) => {
      if (tipo === "ocultar" || tipo === "mostrar") hidden = tipo === "ocultar";
      if (tipo === "portal" || tipo === "retomar" || tipo === "partida") portal = tipo === "portal";
      if (tipo === "partida" || tipo === "retomar") start ??= t;
      if (tipo === "territorio") area = "territorio_" + alvo + "_ms";
      if (tipo === "momento") phase = "momento_" + alvo + "_ms";
      if (start === undefined || hidden || portal) return;
      const delta = (this.events[i + 1]?.ms ?? ms) - t;
      active += delta;
      for (const k of [area, phase]) if (k) metrics[k] = Number(metrics[k] ?? 0) + delta;
    });
    if (start !== undefined) {
      metrics["partida_ms"] = ms - start;
      metrics["ativo_ms"] = active;
      metrics["interrupcao_ms"] = ms - start - active;
    }
    const meta = {
      ...version,
      id: this.id,
      data: this.data,
      dispositivo: this.dispositivo || null,
      modalidade: this.modalidade || null,
      ativa: this.active,
      ...this.context,
    };
    const answers = items.map(({ key }) => [key, this.answers[key] || null]);
    const table = (head: string[], rows: unknown[][]) =>
      csv([
        ["id", "jogo", "versao", "esquema", "commit", ...head],
        ...rows.map((row) => [
          this.id,
          version.jogo,
          version.versao,
          version.esquema,
          version.commit,
          ...row,
        ]),
      ]);
    return {
      sessao: JSON.stringify(
        {
          meta,
          eventos: this.events,
          indicadores: metrics,
          respostas: Object.fromEntries(answers),
        },
        null,
        2,
      ),
      eventos: table(
        ["ms", "tipo", "alvo"],
        this.events.map((e) => [e.ms, e.tipo, e.alvo]),
      ),
      indicadores: table(["indicador", "valor"], Object.entries(metrics)),
      respostas: table(["item", "resposta"], answers),
    };
  }
}
