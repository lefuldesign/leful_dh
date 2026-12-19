# Laboratório de Experiência · entrega 03C

## Base verificada

LeFul integrou o [PR #1](https://github.com/lefuldesign/leful_dh/pull/1) com a referência fb05b78 em 5abfa46. O diff da integração sobre 393ed7e inclui 30 arquivos de interface, testes e documentação. Entre fb05b78 e a main integrada, só o README difere. O motor e os dados permaneceram intactos. A base passou pelos 114 testes, TypeScript e build.

AGENTS.md e o histórico do README documentam sincronização da main com Lovable. O PR anterior não reportou verificações de sincronização e não houve acesso ao editor para confirmar a atualização. O README recupera o link do editor e registra a arquitetura e versões de package.json. A branch feature/jornada-experiencia-03c parte da integração existente. Sem alteração direta da main ou publicação em produção.

## Revisão proposta

1. Em /jornada-da-experiencia, abrir Laboratório. Recusar e jogar normalmente ou consentir em um ensaio técnico descartável.
2. Conferir o [ciclo de observação](OBSERVATION_SPEC.md) em observation.ts, a interface em Lab.tsx e as transições em ExperienceGame, GameArena e Resources. Não há novas dependências ou alterações em regras, dados, autenticação, CADUX ou Academy.
3. Em Observando, interromper. Conferir [itens experimentais](EVALUATION_INSTRUMENT.md), baixar arquivos e excluir a ficha. O relatório do jogador é independente.
4. Inspecionar [JSON sintético](exemplos-sinteticos-03c/sessao.json), CSV de [eventos](exemplos-sinteticos-03c/eventos.csv), [indicadores](exemplos-sinteticos-03c/indicadores.csv) e [respostas em branco](exemplos-sinteticos-03c/respostas.csv) com o [dicionário](DATA_DICTIONARY.md). O ensaio Chromium foi interrompido após o dado. Só o identificador foi substituído por SINTETICO-03C.
5. Revisar [protocolo](USER_TEST_PROTOCOL.md), [aprendizagem](LEARNING_ASSESSMENT.md), [plano](RESEARCH_PLAN_03C.md) e [limites técnicos](TEST_REPORT_03C.md). Perguntas abertas e atividades ficam fora do registro automático para evitar texto pessoal.

## Capturas reais do ensaio automatizado

[Consentimento](screenshots/task-03c/consentimento.jpg) · [Controle](screenshots/task-03c/controle.jpg) · [Instrumento](screenshots/task-03c/instrumento.jpg) · [Celular simulado](screenshots/task-03c/celular.jpg)

Aguardando revisão da direção. Nenhum convite, participante, resposta real ou inferência de eficácia.
