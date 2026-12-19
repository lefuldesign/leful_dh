import { useRef, useState } from "react";
import { Session, items, questions, options, version } from "./observation";
function download(s: Session, key: keyof NonNullable<ReturnType<Session["export"]>>) {
  const json = key === "sessao";
  const link = document.createElement("a");
  link.href = URL.createObjectURL(
    new Blob([s.export()![key]], { type: json ? "application/json" : "text/csv;charset=utf-8" }),
  );
  link.download = "laboratorio-" + s.id + "-" + key + (json ? ".json" : ".csv");
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
export function Lab({
  session: s,
  set,
  close,
}: {
  session: Session | null;
  set: (s: Session | null) => void;
  close: () => void;
}) {
  const [ok, consent] = useState(false),
    [device, setDevice] = useState(""),
    [mode, setMode] = useState("");
  const status = useRef<HTMLElement>(null);
  const [, refresh] = useState(0);
  if (!s)
    return (
      <div className="je-lab">
        <strong>Ensaio técnico · somente dados sintéticos</strong>
        <p>
          Você pode jogar sem participar. Para estudar o uso do jogo, registramos nesta aba um
          código aleatório, data, configuração da missão, decisões, consultas, tempos, pausas da
          aba, resultado e respostas opcionais.
        </p>
        <p>
          Sem envio automático. A observação termina ao concluir ou substituir a partida. Reabra o
          laboratório para interromper, baixar ou excluir. Sair da página ou recarregar descarta os
          registros. Arquivos baixados ficam sob seu controle.
        </p>
        <p>
          O objetivo é localizar dificuldades e orientar melhorias no jogo. Participar é opcional.
          Você pode parar sem prejuízo e pular perguntas.
        </p>
        <section aria-label="Pendências para o piloto">
          <h3>Antes de receber participantes</h3>
          <p>
            A equipe ainda precisa informar o responsável, o contato acessível, quem terá acesso, o
            local de guarda, o prazo e o método de descarte.
          </p>
          <p>
            Para retirar registros desta aba, escolha Observando ou Avaliação e depois Excluir
            avaliação. A exclusão preserva a partida. Para retirar cópias compartilhadas, será
            preciso informar o código da sessão ao responsável. Canal e prazo ainda pendentes. Não
            compartilhe arquivos nesta etapa.
          </p>
        </section>
        <p>
          Versão {version.versao} ·{" "}
          {version.commit ?? "Revisão não verificável. Uso restrito a testes."}
        </p>
        <label>
          <input type="checkbox" checked={ok} onChange={(e) => consent(e.target.checked)} /> Li e
          concordo com a observação local deste ensaio sintético.
        </label>
        {ok && (
          <>
            <label>
              Dispositivo opcional
              <select value={device} onChange={(e) => setDevice(e.target.value)}>
                {["", "Computador", "Celular", "Tablet", "Outro"].map((x) => (
                  <option value={x} key={x}>
                    {x || "Não informar"}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Interação opcional
              <select value={mode} onChange={(e) => setMode(e.target.value)}>
                {["", "Teclado", "Mouse", "Toque", "Voz", "Combinada", "Outra"].map((x) => (
                  <option key={x} value={x}>
                    {x || "Não informar"}
                  </option>
                ))}
              </select>
            </label>
          </>
        )}
        <div className="je-row">
          <button
            className="je-primary"
            disabled={!ok}
            onClick={() => {
              set(new Session(device, mode));
              close();
            }}
          >
            Ativar observação
          </button>
          <button onClick={close}>Continuar sem participar</button>
        </div>
      </div>
    );
  return (
    <div className="je-lab">
      <strong ref={status} tabIndex={-1} role="status">
        {s.active ? "Observação ativa nesta aba" : "Observação encerrada"}
      </strong>
      <div className="je-row">
        {s.active && (
          <button
            className="je-primary"
            onClick={() => {
              s.stop();
              status.current?.focus();
              refresh((x) => x + 1);
            }}
          >
            Interromper observação
          </button>
        )}
        <button
          onClick={() => {
            if (
              window.confirm(
                "Excluir a avaliação desta aba? A partida e os arquivos baixados serão mantidos.",
              )
            ) {
              s.erase();
              set(null);
              close();
            }
          }}
        >
          Excluir avaliação
        </button>
      </div>
      <p>
        Ao sair da página, os registros serão descartados.{" "}
        {s.active
          ? "Para responder após jogar, encerre primeiro a observação."
          : "Baixe os registros que deseja guardar antes de sair."}
      </p>
      {!s.active && (
        <>
          <h3>Experiência com o jogo</h3>
          <p>
            Instrumento experimental, sem validação psicométrica. Respostas opcionais, independentes
            do IQE simulado.
          </p>
          {Object.keys(questions).map((group) => (
            <details key={group}>
              <summary>{group}</summary>
              {items
                .filter((i) => i.group === group)
                .map(({ key, label }) => (
                  <label key={key}>
                    {label}
                    <select
                      defaultValue={s.answers[key] || ""}
                      onChange={(e) => {
                        s.answers[key] = e.target.value;
                      }}
                    >
                      {["", ...options].map((x) => (
                        <option value={x} key={x}>
                          {x || "Sem resposta"}
                        </option>
                      ))}
                    </select>
                  </label>
                ))}
            </details>
          ))}
        </>
      )}
      <h3>Baixar registros locais</h3>
      <p>Código da sessão · {s.id}</p>
      {s.active && (
        <p>Arquivos parciais. Interrompa a observação antes de comparar as quatro exportações.</p>
      )}
      <div className="je-row">
        {(["sessao", "eventos", "indicadores", "respostas"] as const).map((k, i) => (
          <button key={k} onClick={() => download(s, k)}>
            {["Sessão JSON", "Eventos CSV", "Indicadores CSV", "Respostas CSV"][i]}
          </button>
        ))}
      </div>
    </div>
  );
}
