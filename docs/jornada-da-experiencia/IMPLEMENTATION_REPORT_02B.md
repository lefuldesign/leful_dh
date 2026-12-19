# Jornada da Experiência · Tarefa 02B

## 1. Resumo executivo
**Apta com ressalvas.** A MIS-01 ganhou identidade pentagonal, radar ampliável, tutorial opcional e relatório comparativo. Os 109 testes passaram e as quatro partidas reproduziram os resultados anteriores. A avaliação com pessoas ainda está por fazer.

## 2. Estado inicial encontrado
A branch estava em b19808d, com 103 testes aprovados. Executei a arena, examinei as 15 capturas da Tarefa 02 e registrei outras 15 antes das alterações.

## 3. Divergências em relação à direção criativa
O emblema, o tabuleiro e a navegação usavam seis lados. A composição confundia dimensões com etapas. A persona recebia pouco destaque e o saldo saía de vista ao escolher cartas.

## 4. Correções implementadas
Separei o radar, o percurso e a sequência da rodada. A área de decisão mantém pessoa, território, saldo, PX e IQE visíveis durante a rolagem.

## 5. Arquitetura visual do tabuleiro
Acessibilidade ocupa o topo. Em sentido horário seguem Usabilidade, Funcionalidade, Emoção e Valor. A órbita reúne Descoberta, Acesso, Navegação, Utilização, Desempenho e Feedback. O pino laranja indica a posição atual.

## 6. Identidade pentagonal
Portal, central, cartas, verso, conquistas e relatório compartilham a geometria da DEC-VIS-01. O símbolo é provisório. A marca LeFul e o CADUX foram preservados.

## 7. Radar dinâmico
Os cinco valores iniciais são 40, 45, 65, 35 e 55. O IQE inicial é 48. A escala vai de 0 a 100 em intervalos de 20. O motor fornece os indicadores após cada consequência. O painel e a ampliação oferecem leitura textual das variações.

## 8. Design das cartas
Código, dimensão, título, ícone, custo e seleção ficam na frente. Detalhes apresenta princípio, intervenção, condições, benefícios potenciais, risco e validação. A interface distingue disponibilidade, principal, apoio, bloqueio, saldo insuficiente, aplicação e descarte.

## 9. Refinamento da persona
O nome fica no centro do radar. O painel reúne contexto, objetivo, pergunta simulada, evidências conhecidas e última consequência. Nenhuma fala é atribuída a participante real.

## 10. Refinamento dos seis momentos
Situação relaciona incidente e objetivo. Investigação apresenta dado e custo das pistas. Estratégia organiza intenção, cartas e reserva. Reviravolta indica restrições. Consequência mostra gastos, perdas, ganhos e barreiras. Conquista explica PX e próximos passos.

## 11. Tutorial
Cinco passos opcionais explicam a missão, os recursos, o dado, a investigação, a seleção, as barreiras e as revisitas. É possível avançar por teclado, ignorar, fechar e reabrir sem alterar a partida.

## 12. Microinterações
Dado, pistas, seleção, reserva, débito, evento, radar, pino e conquista recebem retorno visual. A redução de movimento desativa animações. A troca de fundo dos botões é imediata para preservar o contraste.

## 13. Relatório final
Radares inicial, final e sobreposto acompanham a tabela de variações. O histórico separa estratégia, experiência simulada, barreiras e cumprimento da missão. Conferi a exportação JSON e a impressão A4 de sete páginas.

## 14. Responsividade
Os 16 estados principais passaram pelas larguras de 1440, 1280, 1024, 768, 390 e 320 CSS px sem excesso horizontal nas regiões medidas. Em telas estreitas, uma legenda associa números e nomes. A mão exige rolagem vertical.

## 15. Acessibilidade
O axe-core não apontou violações em 18 estados após a correção de contraste. Gradientes e SVG tiveram verificações inconclusivas. Conferi pares de cores, teclado, retorno de foco, redução de movimento e zoom de 200%. Não há declaração de conformidade integral com WCAG 2.2 AA ou ABNT NBR 17225:2025.

## 16. Comparação antes e depois
A grade de módulos deu lugar à órbita com radar. A mão diferencia principal e apoios por texto e contorno. A lista de resultados ganhou comparação gráfica e numérica. O arquivo comparacao.html reúne 15 pares de capturas.

## 17. Resultados dos testes
Passaram os 103 testes anteriores e seis novos, TypeScript, ESLint dos componentes e build. O build avisou sobre pacotes acima de 500 kB e uma opção de empacotamento ignorada.

## 18. Resultados das partidas de regressão
As quatro partidas repetiram os dados, resultados, PX, IQE e saldos da Tarefa 02.

|Persona e modo|Semente|PX|IQE|RP gastos/restantes|Resultado|
|---|---|---|---|---|---|
|Marina · Desafio|14|410|78,8|18/6|Vitória com adaptação|
|Rafael · Desafio|7|20|48|2/22|Três barreiras abertas|
|Marina · Aprendizagem|14|380|78,8|19/9|Vitória após revisita|
|Rafael · Aprendizagem|11|395|78,8|17/11|Vitória|

## 19. Inventário de arquivos
Foram alterados ExperienceGame, GameArena, Resources, Report, art e o CSS local. Entraram Pentagon.test.tsx, playthrough02b.py e keyboard02b.py. Atualizei GDD, DESIGN_SYSTEM, MANUAL, ACCEPTANCE_TESTS, TECHNICAL_DECISIONS e CHANGELOG. A entrega inclui os cinco relatórios 02B e USER_TEST_PROTOCOL.md.

## 20. Capturas reais
As 20 imagens solicitadas estão em docs/jornada-da-experiencia/screenshots/task-02b/. A subpasta antes guarda as 15 referências. Todas vêm da aplicação em Chromium.

## 21. Decisões técnicas
O SVG reutiliza os estados públicos. O arredondamento das coordenadas evita diferenças de renderização entre servidor e navegador. Motor, fórmulas, custos, catálogo, personas e critérios de vitória permaneceram intactos.

## 22. Limitações
NVDA, VoiceOver, Orca, Firefox e Safari não estavam disponíveis. Faltam testes em aparelhos físicos. A inspeção do PDF cobriu visualmente a primeira página e verificou o texto das seis visitas. O conversor avisou sobre um glifo sem corte visível na página inspecionada.

## 23. Pendências metodológicas
Validar a compreensão das siglas, o custo combinado das cartas, a leitura da sobreposição, a autonomia e o esforço de rolagem. Submeter símbolo e avatar definitivos à direção.

## 24. Controle de versão
A branch feature/jornada-da-experiencia preserva 5039c30, 013890a e b19808d. Os commits e65e1b3, 9f260fe e 76a0970 registram identidade, experiência e contraste. O GitHub recusou a escrita com HTTP 403. A recuperação local usa o bundle e os patches do pacote Jornada_Tarefa_02B.zip. Sem merge na main ou deploy de produção.

## 25. Preparação da avaliação com participantes
O protocolo propõe 6 a 8 participantes com diferentes experiências em UX e necessidades de acesso. Inclui consentimento, primeira partida, entrevista e análise de dificuldades. A amostra é formativa. Não houve recrutamento ou pesquisa. Verificar exigências éticas institucionais antes de uso científico.

## 26. Parecer final
**Apta com ressalvas** para piloto formativo supervisionado, após revisão das condições de acesso dos participantes. A experiência simulada não comprova qualidade de UX ou acessibilidade. A próxima decisão cabe à direção metodológica e criativa.
