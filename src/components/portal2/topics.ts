import { categories } from "@/lib/editorial-support";
export type Item = Record<string, unknown>;
export const needs = categories;
// Short, non-promissory summaries for existing public topics only. Never seed missing rows.
const topics = [
  {
    title: "Auditoria de Conformidade NBR 17225",
    groups: [0],
    question: "Onde uma pessoa encontra barreiras para concluir uma tarefa digital?",
    output: "Diagnóstico de acessibilidade para orientar a revisão da interface.",
  },
  {
    title: "Design Systems Inclusivos",
    groups: [1],
    question: "Como manter a navegação consistente entre telas?",
    output: "Especificação de componentes e estados de interação.",
  },
  {
    title: "Recursos Educacionais & Web Agêntica",
    groups: [2, 3],
    question: "Como organizar recursos de aprendizagem e avaliar a mediação por agentes de IA?",
    output: "Modelagem de ambientes de aprendizagem e das interações com o conteúdo.",
  },
  {
    title: "Workshops Corporativos CADUX ®",
    groups: [4],
    question: "Como praticar decisões de acessibilidade em equipe?",
    output: "Formação prática para times de produto, design e engenharia.",
  },
];
export function topic(item: Item) {
  return topics.find((t) => t.title === item["titulo"]);
}
export function summary(item: Item) {
  return topic(item)?.output ?? String(item["descricao"] ?? "");
}

export function groupsFor(item: Item) {
  const id = needs.indexOf(String(item["category"] ?? ""));
  return id >= 0 ? [id] : (topic(item)?.groups ?? [needs.length]);
}
