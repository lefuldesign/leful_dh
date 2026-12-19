import { Accessibility, MousePointer2, Settings, Heart, Gem } from "lucide-react";
import { catalog, type Dimension } from "@/lib/jornadaExperiencia";
export const dimension = (id: Dimension) => catalog.dimensions.find((d) => d.id === id)!;
export const title = (items: { id: string; title: string }[], id: string) =>
  items.find((x) => x.id === id)?.title ?? id;
export const abilities: Record<string, string> = {
  freeEvidence: "Revelar a primeira evidência inédita sem custo durante a investigação.",
  discountOne: "Descontar 1 RP de uma carta efetiva na confirmação.",
  swapBefore: "Trocar uma carta durante a estratégia, antes da reviravolta.",
  revealBarrier:
    "Consultar o estado da barreira do território durante a investigação ou estratégia.",
  previewEvent: "Antecipar o evento durante a investigação ou estratégia.",
  swapAfter: "Fazer uma troca adicional após a troca normal da reviravolta.",
};
export const phases = {
  SITUATION: "Situação",
  INVESTIGATION: "Investigação",
  STRATEGY: "Estratégia",
  TWIST: "Reviravolta",
  CONSEQUENCE: "Consequência",
  CONQUEST: "Conquista",
  FINISHED: "Resultado",
};
export const symbols = {
  ACE: Accessibility,
  USA: MousePointer2,
  FUN: Settings,
  EMO: Heart,
  VAL: Gem,
};

// Educational prompts for the current territory. They assert no observed outcome.
export const questions: Record<string, Record<string, string>> = {
  Marina: {
    S01: "Se eu consultar a inscrição no intervalo, como descubro qual prazo vale?",
    S02: "Se o acesso falhar no celular, consigo entrar por outro caminho?",
    S03: "Depois de abrir um documento, consigo achar o ponto em que parei?",
    S04: "Preciso digitar de novo algo que já informei?",
    S05: "Se a conexão cair, consigo retomar sem preencher tudo de novo?",
    S06: "Como sei se posso fechar a página sem repetir o envio?",
  },
  Rafael: {
    S01: "Como descubro qual data vale ao ouvir as orientações?",
    S02: "Consigo identificar e acionar o controle de entrada pelo leitor de tela?",
    S03: "Ao percorrer os links, consigo distinguir os documentos?",
    S04: "Como descubro qual campo precisa de correção?",
    S05: "Se a sessão terminar, terei de percorrer novamente todo o formulário?",
    S06: "Ao concluir, o leitor de tela anuncia que a matrícula foi registrada?",
  },
};
export const incidents: Record<string, string> = {
  S01: "O período de matrícula está aberto, mas os prazos não coincidem. Que informação precisa ficar clara antes de começar?",
  S02: "A autenticação interrompeu o caminho até a matrícula. Como garantir uma entrada autônoma?",
  S03: "A lista de documentos é difícil de localizar. Como encontrar o próximo passo sem perder a orientação?",
  S04: "O formulário pede informações repetidas. O que pode mudar sem eliminar requisitos essenciais?",
  S05: "Uma interrupção ameaça o progresso já feito. Como permitir uma retomada confiável?",
  S06: "Depois do envio, falta uma confirmação. Como verificar se a matrícula foi registrada e comunicar o resultado?",
};
